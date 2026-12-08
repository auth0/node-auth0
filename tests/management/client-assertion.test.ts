import { decodeProtectedHeader, exportPKCS8, generateKeyPair, jwtVerify } from "jose";
import { TokenProvider } from "../../src/index.js";

const DOMAIN = "tenant.auth0.com";
const CLIENT_ID = "test-client-id";

// These tests run against the real jose package (it is not mocked) so that a jose upgrade that changes how the
// client assertion is signed is caught.
describe("TokenProvider client assertion", () => {
    const algs = ["RS256", "PS256", "ES256", "EdDSA"] as const;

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
});
