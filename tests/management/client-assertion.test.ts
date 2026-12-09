import { generateKeyPairSync, type KeyObject } from "crypto";
import { decodeProtectedHeader, exportPKCS8, generateKeyPair, jwtVerify } from "jose";
import { TokenProvider } from "../../src/index.js";

const DOMAIN = "tenant.auth0.com";
const CLIENT_ID = "test-client-id";

// These tests run against the real jose package (it is not mocked) so that a jose upgrade that changes how the
// client assertion is signed is caught.
describe("TokenProvider client assertion", () => {
    // RS256, RS384 and PS256 are the algorithms Auth0 accepts for client assertions; ES256 and EdDSA are covered too
    // because the SDK lets callers choose any algorithm jose can sign with.
    const algs = ["RS256", "RS384", "PS256", "ES256", "EdDSA"] as const;

    const requestFor = async (alg: string | undefined) => {
        const { publicKey, privateKey } = await generateKeyPair(alg ?? "RS256", { extractable: true });
        let body: URLSearchParams | undefined;
        const provider = new TokenProvider({
            domain: DOMAIN,
            clientId: CLIENT_ID,
            audience: `https://${DOMAIN}/api/v2/`,
            clientAssertionSigningKey: await exportPKCS8(privateKey),
            ...(alg ? { clientAssertionSigningAlg: alg } : {}),
            fetch: async (_url: unknown, init?: RequestInit) => {
                body = new URLSearchParams(String(init?.body));
                return new Response(JSON.stringify({ access_token: "token", expires_in: 3600 }), { status: 200 });
            },
        } as ConstructorParameters<typeof TokenProvider>[0]);

        await expect(provider.getAccessToken()).resolves.toBe("token");
        return { publicKey, body: body as URLSearchParams };
    };

    it.each(algs)("signs a verifiable %s client assertion", async (alg) => {
        const { publicKey, body } = await requestFor(alg);

        expect(body.get("client_assertion_type")).toBe("urn:ietf:params:oauth:client-assertion-type:jwt-bearer");
        const assertion = body.get("client_assertion") as string;
        expect(decodeProtectedHeader(assertion)).toEqual({ alg });

        const { payload } = await jwtVerify(assertion, publicKey, {
            issuer: CLIENT_ID,
            subject: CLIENT_ID,
            audience: `https://${DOMAIN}/`,
        });
        expect(Object.keys(payload).sort()).toEqual(["aud", "exp", "iat", "iss", "jti", "sub"]);
        expect((payload.exp as number) - (payload.iat as number)).toBe(180);
        expect(payload.jti).toMatch(/^[0-9a-f-]{36}$/);
    });

    it("defaults to RS256", async () => {
        const { body } = await requestFor(undefined);
        expect(decodeProtectedHeader(body.get("client_assertion") as string)).toEqual({ alg: "RS256" });
    });

    it("rejects a key that is not PKCS#8", async () => {
        const provider = new TokenProvider({
            domain: DOMAIN,
            clientId: CLIENT_ID,
            audience: `https://${DOMAIN}/api/v2/`,
            clientAssertionSigningKey: "not a key",
        });
        await expect(provider.getAccessToken()).rejects.toThrow('"pkcs8" must be PKCS#8 formatted string');
    });
    describe("with an ordinary RSA key made by Node crypto", () => {
        const pem = (key: KeyObject) => key.export({ type: "pkcs8", format: "pem" }) as string;
        const providerFor = (clientAssertionSigningKey: string, clientAssertionSigningAlg?: string) =>
            new TokenProvider({
                domain: DOMAIN,
                clientId: CLIENT_ID,
                audience: `https://${DOMAIN}/api/v2/`,
                clientAssertionSigningKey,
                ...(clientAssertionSigningAlg ? { clientAssertionSigningAlg } : {}),
                fetch: async () => new Response(JSON.stringify({ access_token: "token", expires_in: 3600 })),
            } as ConstructorParameters<typeof TokenProvider>[0]);

        it.each(["RS256", "RS384", "PS256"])("signs %s", async (alg) => {
            const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
            await expect(providerFor(pem(privateKey), alg).getAccessToken()).resolves.toBe("token");
        });

        it("rejects a key that does not match the algorithm", async () => {
            const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
            await expect(providerFor(pem(privateKey), "ES256").getAccessToken()).rejects.toMatchObject({
                name: "DataError",
                message: "Invalid key type",
            });
        });

        it("rejects an unsupported algorithm", async () => {
            const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
            await expect(providerFor(pem(privateKey), "FOO").getAccessToken()).rejects.toMatchObject({
                name: "JOSENotSupported",
                code: "ERR_JOSE_NOT_SUPPORTED",
                message: 'Invalid or unsupported "alg" (Algorithm) value',
            });
        });

        it("rejects an RSA key under 2048 bits", async () => {
            const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 1024 });
            const error = await providerFor(pem(privateKey), "RS256")
                .getAccessToken()
                .catch((e: unknown) => e);
            expect(error).toBeInstanceOf(TypeError);
            expect((error as Error).message).toBe("RS256 requires key modulusLength to be 2048 bits or larger");
        });

        // These keys signed fine with jose 5 (it used Node KeyObjects) and are rejected by jose 6 (it uses WebCrypto).
        // The tests document the behavior change so a later jose release that supports them shows up as a failure here.
        describe("keys that worked with jose 5 and are rejected by jose 6", () => {
            it("rejects an RSA-PSS key (id-RSASSA-PSS PKCS#8) with PS256", async () => {
                const { privateKey } = generateKeyPairSync("rsa-pss", { modulusLength: 2048 });
                await expect(providerFor(pem(privateKey), "PS256").getAccessToken()).rejects.toMatchObject({
                    name: "DataError",
                    message: "Invalid key type",
                });
            });

            it("rejects ES256K with a secp256k1 key", async () => {
                const { privateKey } = generateKeyPairSync("ec", { namedCurve: "secp256k1" });
                await expect(providerFor(pem(privateKey), "ES256K").getAccessToken()).rejects.toMatchObject({
                    name: "JOSENotSupported",
                    code: "ERR_JOSE_NOT_SUPPORTED",
                    message: 'Invalid or unsupported "alg" (Algorithm) value',
                });
            });

            it("rejects EdDSA with an Ed448 key", async () => {
                const { privateKey } = generateKeyPairSync("ed448");
                await expect(providerFor(pem(privateKey), "EdDSA").getAccessToken()).rejects.toMatchObject({
                    name: "DataError",
                    message: "Invalid key type",
                });
            });
        });
    });
});
