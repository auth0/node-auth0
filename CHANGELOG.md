# Change Log

## [v7.11.0](https://github.com/auth0/node-auth0/tree/v7.11.0) (2026-12-16)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.10.0...v7.11.0)

**⚠️ Breaking Changes**

- Removed the `verifiableCredentials.verification.templates` resource from `ManagementClient`, together with its request and response types (`CreateVerifiableCredentialTemplateRequestContent`, `UpdateVerifiableCredentialTemplateRequestContent`, `ListVerifiableCredentialTemplatesRequestParameters`, `VerifiableCredentialTemplateResponse`, the `MdlPresentation*` types and the related response contents), the `*:vdcs_templates` OAuth scopes, and the `auth0/verifiableCredentials*` sub-path exports, as the verifiable credentials templates endpoints are no longer available in the Management API; TypeScript code referencing them will no longer compile [\#1456](https://github.com/auth0/node-auth0/pull/1456) ([fern-api[bot]](https://github.com/apps/fern-api))

**Added**

- feat: add `id_token_encrypted_response_alg`, `id_token_encrypted_response_encs`, `require_id_token_encrypted_response`, `userinfo_encrypted_response_alg`, `userinfo_encrypted_response_encs`, `require_userinfo_encrypted_response`, `userinfo_signed_response_algs`, and `require_userinfo_signed_response` to OIDC connection options (`ConnectionPropertiesOptions` and `UpdateConnectionOptions`), with the matching enum types [\#1456](https://github.com/auth0/node-auth0/pull/1456) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add `encryption_alg` to the connection keys create and rotate requests [\#1456](https://github.com/auth0/node-auth0/pull/1456) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add `organizationTemplates.delete`. The call is idempotent, and the default template and templates assigned to an organization cannot be deleted [\#1456](https://github.com/auth0/node-auth0/pull/1456) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add typed enums for the form node, widget, block, field, and component category types, `FormFieldPaymentConfigChargeTypeEnum`, and `FlowsVaultConnectionAppIdEnum` [\#1456](https://github.com/auth0/node-auth0/pull/1456) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.10.0](https://github.com/auth0/node-auth0/tree/v7.10.0) (2026-12-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.9.0...v7.10.0)

**Added**

- feat: add Workload Federation, Organization Templates, Metric Streams and connection profile domain aliases [\#1450](https://github.com/auth0/node-auth0/pull/1450) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.9.0](https://github.com/auth0/node-auth0/tree/v7.9.0) (2026-11-23)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.8.0...v7.9.0)

**⚠️ Breaking Changes**

- Removed `genai_trial` from `TenantSettingsFlags` (no longer in the API spec); TypeScript code referencing it will no longer compile [\#1447](https://github.com/auth0/node-auth0/pull/1447) ([fern-api[bot]](https://github.com/apps/fern-api))

**Added**

- feat: add Google account linking, SSEC Universal Logout, and connection encryption keys [\#1447](https://github.com/auth0/node-auth0/pull/1447) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.8.0](https://github.com/auth0/node-auth0/tree/v7.8.0) (2026-11-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.7.0...v7.8.0)

**Added**

- feat: add passkey signup behavior on connections and pending-consent ACUL screen; improve OIDC support docs [\#1439](https://github.com/auth0/node-auth0/pull/1439) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.7.0](https://github.com/auth0/node-auth0/tree/v7.7.0) (2026-11-04)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.6.0...v7.7.0)

**Added**

- feat: add Universal Portals, agent ID on clients, agent subject claims, and SAML Private Key JWT; fix consent signing keys response [\#1437](https://github.com/auth0/node-auth0/pull/1437) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add user consent signing keys, client oidc_support, connection otp_settings, and resource server type [\#1436](https://github.com/auth0/node-auth0/pull/1436) ([fern-api[bot]](https://github.com/apps/fern-api))

**Fixed**

- Remove links to non-existing FAQ and examples docs in GitHub issue and bug templates [\#1388](https://github.com/auth0/node-auth0/pull/1388) ([lukaselmer](https://github.com/lukaselmer))
- fix: validate domain for every auth mode [\#1429](https://github.com/auth0/node-auth0/pull/1429) ([amitsingh05667](https://github.com/amitsingh05667))

## [v7.6.0](https://github.com/auth0/node-auth0/tree/v7.6.0) (2026-10-19)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.5.0...v7.6.0)

**Added**

- feat: add SSE reconnection, passkey guardian factor, and additionalBodyParameters; reject dot-segment path params [\#1428](https://github.com/auth0/node-auth0/pull/1428) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.5.0](https://github.com/auth0/node-auth0/tree/v7.5.0) (2026-10-14)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.4.0...v7.5.0)

**Added**

- feat: add client profiles, attack protection CAPTCHA policies, client grants search, and CIMD external metadata status / dynamic registration [\#1425](https://github.com/auth0/node-auth0/pull/1425) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.4.0](https://github.com/auth0/node-auth0/tree/v7.4.0) (2026-10-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.3.0...v7.4.0)

**Added**

- feat: add clients.search, anonymous session network binding, brute-force form submission mode, DPoP strict refresh token binding; move experiment & feature flag status transitions to PATCH [\#1423](https://github.com/auth0/node-auth0/pull/1423) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.3.0](https://github.com/auth0/node-auth0/tree/v7.3.0) (2026-09-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.2.0...v7.3.0)

**Added**

- feat: consent non-repudiation, Experiment Center EA, OIDC client support; remove Organization Templates [\#1413](https://github.com/auth0/node-auth0/pull/1413) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.2.0](https://github.com/auth0/node-auth0/tree/v7.2.0) (2026-09-16)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.1.0...v7.2.0)

**Added**

- feat: My Organization Member Management EA, Resource Server Access Token Custom Claims, and Organization Connection Member Access Level [\#1406](https://github.com/auth0/node-auth0/pull/1406) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.1.0](https://github.com/auth0/node-auth0/tree/v7.1.0) (2026-09-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v7.0.0...v7.1.0)

**⚠️ Breaking Changes**

- Removed the top-level `client.organizationTemplates` resource (`list()`, `create()`, `get()`, `update()`, `listOrganizations()`), a Limited EA feature that was exposed before it was ready; removed associated `OauthScope` values `CreateOrganizationTemplates` and `UpdateOrganizationTemplates`; removed types `ListOrganizationTemplatesPaginatedResponseContent`, `OrganizationTemplateAssignedOrganization`, `ListTemplateOrganizationsPaginatedResponseContent`, `OrganizationTemplatesClient` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- Renamed and removed beta `-mcp` values on `ConnectionStrategyEnum` and `ConnectionIdentityProviderEnum`: dropped the `-mcp` suffix on `asana`, `atlassian`, `gitlab`, and `slack`; removed `docusign`, `figma`, `gusto`, `heroku`, `intercom`, `pagerduty`, `supabase`, `vercel`, and `xero`; `notion`, `cloudflare`, `hubspot`, `linear`, and `sentry` still use the `-mcp` suffix [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

**Added**

- feat: add `guardian.get()` / `guardian.set()` for Guardian settings (`GET/PUT /api/v2/guardian/settings`), along with the `GetGuardianSettingsResponseContent`, `SetGuardianSettingsResponseContent`, and `SetGuardianSettingsRequestContent` types; properties: `display_remember_me_checkbox`, `remember_me_default_value`, `mfa_session_inactivity_timeout`, `mfa_session_overall_timeout` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `guardian.factors.email.get()` / `guardian.factors.email.set()` for email MFA factor settings (`GET/PUT /api/v2/guardian/factors/email/settings`), along with the `GetEmailFactorSettingsResponseContent`, `SetEmailFactorSettingsResponseContent`, and `SetEmailFactorSettingsRequestContent` types; properties: `otp_length`, `otp_expiration_time` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `guardian.factors.phone.get()` / `guardian.factors.phone.set()` for phone MFA factor settings (`GET/PUT /api/v2/guardian/factors/phone/settings`), along with the `GetPhoneFactorSettingsResponseContent`, `SetPhoneFactorSettingsResponseContent`, and `SetPhoneFactorSettingsRequestContent` types; properties: `otp_length`, `otp_expiration_time` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `client.experimentation.experiments.advanceRamp(id, request)` for the Experimentation API (`POST /api/v2/experimentation/experiments/{id}/advance-ramp`), along with the `AdvanceRampResponseContent` and `AdvanceRampRequestContent` types; add `UpdateExperimentation: "update:experimentation"` to `OauthScope` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `organizations.search(request)` for the cursor-paginated search endpoint (`GET /api/v2/organizations/search`) with SCIM/Lucene filter syntax, along with the `SearchOrganizationsRequestParameters`, `SearchOrganization`, `SearchOrganizationsPaginatedResponseContent`, `OrganizationSortFieldEnum`, and `SearchParserEnum` types [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `resourceServers.search(request)` for the cursor-paginated search endpoint (`GET /api/v2/resource-servers/search`) with SCIM/Lucene filter syntax, along with the `SearchResourceServersRequestParameters`, `ResourceServerSearchResponse`, `SearchResourceServersResponseContent`, and `ResourceServerSortFieldEnum` types [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add the `AnonymousSessions` type (with `CreateAnonymousSessions` and `UpdateAnonymousSessions`) to `Client`, `CreateClientRequestContent`, `UpdateClientRequestContent`, and all client response types via `anonymous_sessions.active` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `TenantSettingsSessionsAnonymous` to tenant settings (`sessions.anonymous.lifetime_in_minutes`, `sessions.anonymous.activate_cookie`) [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `subject_type_authorization.anonymous_user.policy` (`deny_all` | `require_client_grant`) and `token_lifetime_for_anonymous_access_tokens` to resource server types, along with `ResourceServerSubjectTypeAuthorizationAnonymousUser` and `ResourceServerSubjectTypeAuthorizationAnonymousUserPolicyEnum` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

- feat: add `GatewayTimeoutError` type and map HTTP `504` responses to it; surfaced in `organizations.search()` and `resourceServers.search()` [\#1404](https://github.com/auth0/node-auth0/pull/1404) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v7.0.0](https://github.com/auth0/node-auth0/tree/v7.0.0) (2026-09-08)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v6.4.0...v7.0.0)

> **Important:** `v7.0.0` introduces breaking changes. Please review the [v7 Migration Guide](https://github.com/auth0/node-auth0/blob/master/v7_MIGRATION_GUIDE.md) for detailed upgrade instructions.

**⚠️ BREAKING CHANGES**

- Removed `AuthenticationClient` and all sub-clients (`database`, `oauth`, `passwordless`, `backchannel`, `tokenExchange`). Migrate to [`@auth0/auth0-auth-js`](https://github.com/auth0/auth0-auth-js).
- Removed `UserInfoClient`. Use `authClient.getUserInfo()` from `@auth0/auth0-auth-js`.
- Removed public `ResponseError`, `FetchError`, and `JSONApiResponse` exports.

**Changed**

- Management client now acquires client-credentials tokens natively, without the removed shared `BaseAPI` runtime. (\[BREAKING\] feat!: remove Authentication layer [\#1390](https://github.com/auth0/node-auth0/pull/1390) ([tusharpandey13](https://github.com/tusharpandey13)))

## [v6.4.0](https://github.com/auth0/node-auth0/tree/v6.4.0) (2026-09-04)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v6.3.0...v6.4.0)

**Added**

- feat: SDK regeneration - Network ACL HMAC keys, B2B Integration EA, Organization Templates, and EventStream consolidation [\#1400](https://github.com/auth0/node-auth0/pull/1400) ([fern-api[bot]](https://github.com/apps/fern-api))

**Fixed**

- fix: forward plain-string headers to token fetch request [\#1392](https://github.com/auth0/node-auth0/pull/1392) ([ankita10119](https://github.com/ankita10119))

## [v6.3.0](https://github.com/auth0/node-auth0/tree/v6.3.0) (2026-08-19)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v6.2.0...v6.3.0)

**Added**

- feat: add Network ACL Keys, 3P client access, and XAA connection profile support [\#1391](https://github.com/auth0/node-auth0/pull/1391) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v6.2.0](https://github.com/auth0/node-auth0/tree/v6.2.0) (2026-08-05)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v6.1.0...v6.2.0)

**Added**

- feat: add org-level roles, Google Workspace groups GA, org-to-app entitlement, and agents support [\#1385](https://github.com/auth0/node-auth0/pull/1385) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v6.1.0](https://github.com/auth0/node-auth0/tree/v6.1.0) (2026-07-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v6.0.0...v6.1.0)

**Added**

- feat(management): add sub-package exports and management auth helper [\#1373](https://github.com/auth0/node-auth0/pull/1373) ([developerkunal](https://github.com/developerkunal))
- feat: add XAA resource app, branding identifiers, session actor, and 3P SSO ticket config [\#1375](https://github.com/auth0/node-auth0/pull/1375) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v6.0.0](https://github.com/auth0/node-auth0/tree/v6.0.0) (2026-07-15)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.14.0...v6.0.0)

> **Important:** `v6.0.0` introduces breaking changes. Please review the [v6 Migration Guide](https://github.com/auth0/node-auth0/blob/master/v6_MIGRATION_GUIDE.md) for detailed upgrade instructions.

**⚠️ BREAKING CHANGES**

- `ConnectionAttributeIdentifier` has been replaced with three identifier-specific types: `EmailAttributeIdentifier`, `PhoneAttributeIdentifier`, and `UsernameAttributeIdentifier` [\#1363](https://github.com/auth0/node-auth0/pull/1363) ([fern-api[bot]](https://github.com/apps/fern-api))
- `PhoneProviderProtectionBackoffStrategyEnum` variant `None` (value: `"none"`) has been renamed to `Default` (value: `"default"`) to align with the updated API [\#1363](https://github.com/auth0/node-auth0/pull/1363) ([fern-api[bot]](https://github.com/apps/fern-api))
- Removed `client.users.federatedConnectionsTokensets` sub-client, including its `list()` and `delete()` methods [\#1369](https://github.com/auth0/node-auth0/pull/1369) ([fern-api[bot]](https://github.com/apps/fern-api))
- Removed `federated_connections_access_tokens` field from all connection option types (create and update) [\#1369](https://github.com/auth0/node-auth0/pull/1369) ([fern-api[bot]](https://github.com/apps/fern-api))

**Added**

- feat: remove federatedConnectionsTokensets, add custom token exchange suspicious IP throttling stage, and internal fetcher improvements [\#1369](https://github.com/auth0/node-auth0/pull/1369) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add org role members, third-party client access, passwordless type fixes, and OIDC connection updates [\#1363](https://github.com/auth0/node-auth0/pull/1363) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add Node.js 26 support [\#1356](https://github.com/auth0/node-auth0/pull/1356) ([Poggen](https://github.com/Poggen))

**Fixed**

- fix: upgrade jose from v4 to v5 to fix pnpm trust policy install failure [\#1362](https://github.com/auth0/node-auth0/pull/1362) ([ankita10119](https://github.com/ankita10119))

## [v5.14.0](https://github.com/auth0/node-auth0/tree/v5.14.0) (2026-07-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.13.0...v5.14.0)

**Added**

- feat: add Node.js 26 support [\#1356](https://github.com/auth0/node-auth0/pull/1356) ([Poggen](https://github.com/Poggen))

**Fixed**

- fix: upgrade jose from v4 to v5 to fix pnpm trust policy install failure [\#1362](https://github.com/auth0/node-auth0/pull/1362) ([ankita10119](https://github.com/ankita10119))

## [v5.13.0](https://github.com/auth0/node-auth0/tree/v5.13.0) (2026-06-24)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.12.0...v5.13.0)

**Added**

- feat: add phone provider protection, token vault access, and cross-app connection support [\#1359](https://github.com/auth0/node-auth0/pull/1359) ([fern-api[bot]](https://github.com/apps/fern-api))

**Fixed**

- fix: Refactor artifact path and version handling in RL Scanner action [\#1287](https://github.com/auth0/node-auth0/pull/1287) ([amitsingh05667](https://github.com/amitsingh05667))
- fix: replace DOM globals and with inline types in models.ts [\#1323](https://github.com/auth0/node-auth0/pull/1323) ([amitsingh05667](https://github.com/amitsingh05667))

## [v5.12.0](https://github.com/auth0/node-auth0/tree/v5.12.0) (2026-06-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.11.0...v5.12.0)

**Added**

- feat: add tenant security headers, minute-based session lifetimes, and OIDC session expiry [\#1351](https://github.com/auth0/node-auth0/pull/1351) ([developerkunal](https://github.com/developerkunal))

**Fixed**

- fix: implement retry logic for socket hang up errors in HTTP requests [\#1341](https://github.com/auth0/node-auth0/pull/1341) ([amitsingh05667](https://github.com/amitsingh05667))

## [v5.11.0](https://github.com/auth0/node-auth0/tree/v5.11.0) (2026-05-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.10.0...v5.11.0)

**Added**

- feat: add rate limit policies, group/org role management, and user effective roles/permissions [\#1348](https://github.com/auth0/node-auth0/pull/1348) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.10.0](https://github.com/auth0/node-auth0/tree/v5.10.0) (2026-05-13)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.9.1...v5.10.0)

**Added**

- feat: add passkey authentication methods, ephemeral session support, and improved error handling [\#1342](https://github.com/auth0/node-auth0/pull/1342) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.9.1](https://github.com/auth0/node-auth0/tree/v5.9.1) (2026-05-05)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.9.0...v5.9.1)

**Security**

- UUID Package Dependency Update [\#1337](https://github.com/auth0/node-auth0/pull/1337) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.9.0](https://github.com/auth0/node-auth0/tree/v5.9.0) (2026-04-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.8.0...v5.9.0)

**Added**

- feat: add events SSE streaming, bulk refresh token revocation, and query string builder [\#1331](https://github.com/auth0/node-auth0/pull/1331) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.8.0](https://github.com/auth0/node-auth0/tree/v5.8.0) (2026-04-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.7.0...v5.8.0)

**⚠️ BREAKING CHANGES**

- Removed `invitation_landing_client_id` and `allowed_roles` fields from `ClientMyOrganizationPatchConfiguration`, `ClientMyOrganizationPostConfiguration`, and `ClientMyOrganizationResponseConfiguration` [\#1328](https://github.com/auth0/node-auth0/pull/1328) ([fern-api[bot]](https://github.com/apps/fern-api))

**Added**

- Session Transfer Delegation: new `delegation` property on `ClientSessionTransferConfiguration` with `ClientSessionTransferDelegationConfiguration` interface supporting `allow_delegated_access` and `enforce_device_binding` options [\#1328](https://github.com/auth0/node-auth0/pull/1328) ([fern-api[bot]](https://github.com/apps/fern-api))
- Self-Service SSO Ticket Features: new `enabled_features` property on `CreateSelfServiceProfileSsoTicketRequestContent` with `SelfServiceProfileSsoTicketEnabledFeatures` interface supporting `sso`, `domain_verification`, and `provisioning` toggles [\#1328](https://github.com/auth0/node-auth0/pull/1328) ([fern-api[bot]](https://github.com/apps/fern-api))
- Self-Service SSO Ticket Domain Aliases: new `pending_domains` field on `SelfServiceProfileSsoTicketDomainAliasesConfig` [\#1328](https://github.com/auth0/node-auth0/pull/1328) ([fern-api[bot]](https://github.com/apps/fern-api))

**Changed**

- Updated JSDoc descriptions for `default_for` field across Client Grant response types and `CreateClientGrantRequestContent` [\#1328](https://github.com/auth0/node-auth0/pull/1328) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.7.0](https://github.com/auth0/node-auth0/tree/v5.7.0) (2026-04-17)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.6.0...v5.7.0)

**Added**

- feat: add third-party client security, synchronized groups, and new event stream types [\#1326](https://github.com/auth0/node-auth0/pull/1326) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.6.0](https://github.com/auth0/node-auth0/tree/v5.6.0) (2026-04-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.5.0...v5.6.0)

**Added**

- Feat: Passthrough fetch, error cause propagation, type refinements, and core improvements [\#1318](https://github.com/auth0/node-auth0/pull/1318) ([fern-api[bot]](https://github.com/apps/fern-api))
- Feat: Added Organization Connections and type updates [\#1315](https://github.com/auth0/node-auth0/pull/1315) ([fern-api[bot]](https://github.com/apps/fern-api))
- Feat: Added CIMD client support, default custom domains, refresh token listing, and type updates [\#1314](https://github.com/auth0/node-auth0/pull/1314) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.5.0](https://github.com/auth0/node-auth0/tree/v5.5.0) (2026-03-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.4.0...v5.5.0)

**Added**

- feat: add group management scopes and network ACL enhancements [\#1305](https://github.com/auth0/node-auth0/pull/1305) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.4.0](https://github.com/auth0/node-auth0/tree/v5.4.0) (2026-03-04)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.3.1...v5.4.0)

**Added**

- Feat: Added new connection options, type consolidation, and core improvements [\#1301](https://github.com/auth0/node-auth0/pull/1301) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.3.1](https://github.com/auth0/node-auth0/tree/v5.3.1) (2026-02-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.3.0...v5.3.1)

**Added**

- Feat: Added pagination support for Actions Modules Versions API and type improvements [\#1298](https://github.com/auth0/node-auth0/pull/1298) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.3.0](https://github.com/auth0/node-auth0/tree/v5.3.0) (2026-01-29)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.2.0...v5.3.0)

**Added**

- Feat: Added support for Actions Modules API, Connection OTP Authentication and Custom Domain Passkey rpId [\#1292](https://github.com/auth0/node-auth0/pull/1292) ([fern-api[bot]](https://github.com/apps/fern-api))
- Feat: Added support for SCIM Groups API and Self-Service Organization Domain endpoints [\#1289](https://github.com/auth0/node-auth0/pull/1289) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: Refresh Token Metadata API and Organization Discovery Domain by Name [\#1283](https://github.com/auth0/node-auth0/pull/1283) ([fern-api[bot]](https://github.com/apps/fern-api))

## [v5.2.0](https://github.com/auth0/node-auth0/tree/v5.2.0) (2025-12-10)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.1.0...v5.2.0)

**Added**

- feat: Directory Provisioning API for connections [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Guardian Push Notification `updateApnsProvider()`, `updateFcmProvider()`, `updateFcmv1Provider()` methods [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Client Token Exchange `token_exchange` configuration [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Organization Discovery Domains `use_for_organization_discovery` field [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Custom Domain `domain_metadata` field [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Change Password Ticket `identity` option [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))
- feat: Connection Profiles API [\#1277](https://github.com/auth0/node-auth0/pull/1277) ([developerkunal](https://github.com/developerkunal))
- feat: Organization Express Configuration API [\#1277](https://github.com/auth0/node-auth0/pull/1277) ([developerkunal](https://github.com/developerkunal))
- feat: SDK logging support [\#1274](https://github.com/auth0/node-auth0/pull/1274) ([developerkunal](https://github.com/developerkunal))

**Fixed**

- fix: Resolve `hasNextPage()` infinite loop when `per_page` is not specified [\#1279](https://github.com/auth0/node-auth0/pull/1279) ([developerkunal](https://github.com/developerkunal))

**Changed**

- Guardian Push Notification `setApnsProvider()`, `setFcmProvider()`, `setFcmv1Provider()` now use PUT instead of PATCH [\#1278](https://github.com/auth0/node-auth0/pull/1278) ([developerkunal](https://github.com/developerkunal))

## [v5.1.0](https://github.com/auth0/node-auth0/tree/v5.1.0) (2025-11-06)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v5.0.0...v5.1.0)

**Added**

- feat: add Bot Detection and CAPTCHA attack protection endpoints [\#1235](https://github.com/auth0/node-auth0/pull/1235) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: Add organization discovery domains support [\#1225](https://github.com/auth0/node-auth0/pull/1225) ([fern-api[bot]](https://github.com/apps/fern-api))
- feat: add User Attribute Profiles, Connected Accounts, Sessions Update APIs and improvements [\#1222](https://github.com/auth0/node-auth0/pull/1222) ([fern-api[bot]](https://github.com/apps/fern-api))

**Fixed**

- fix: Consolidate type exports to resolve 'too many open files' error in serverless environments [\#1241](https://github.com/auth0/node-auth0/pull/1241) ([fern-api[bot]](https://github.com/apps/fern-api))
- fix: Fix header merging case-sensitivity issue [\#1238](https://github.com/auth0/node-auth0/pull/1238) ([fern-api[bot]](https://github.com/apps/fern-api))
- fix: Correct pagination `hasNextPage` logic and offset increment for Management API [\#1237](https://github.com/auth0/node-auth0/pull/1237) ([fern-api[bot]](https://github.com/apps/fern-api))
- Fix: id field in SignUpResponse [\#1190](https://github.com/auth0/node-auth0/pull/1190) ([tanya732](https://github.com/tanya732))

## [v5.0.0](https://github.com/auth0/node-auth0/tree/v5.0.0) (2025-09-15)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.29.0...v5.0.0)

🎉 **General Availability of v5.0.0**

This release promotes the v5 beta to a stable release.
If you are upgrading from v4.x, please review the [Migration Guide](https://github.com/auth0/node-auth0/blob/master/v5_MIGRATION_GUIDE.md) before upgrading.

### Highlights

- Complete rewrite of the **Management API client** using Fern code generation
- Significantly improved **TypeScript support** with stronger types and standardized error handling
- Modular **sub-client architecture** for better API discoverability and consistency
- Fully compatible **Authentication API client** — no breaking changes
- Optional **v4.x-compatible legacy client** available at `auth0/legacy`
- Updated **minimum Node.js version** to `^20.19.0 || ^22.12.0 || ^24.0.0`
- Introduced **modern package exports** with support for CommonJS and ESM

## [v4.29.0](https://github.com/auth0/node-auth0/tree/v4.29.0) (2025-09-01)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.28.0...v4.29.0)

**Added**

- Feat: Added Support for M2M Token Quota FF [\#1164](https://github.com/auth0/node-auth0/pull/1164) ([tanya732](https://github.com/tanya732))
- Feat: Added support for CIBA with RAR for Email [\#1159](https://github.com/auth0/node-auth0/pull/1159) ([tanya732](https://github.com/tanya732))
- Feat: Added Support for Application Access Permission [\#1152](https://github.com/auth0/node-auth0/pull/1152) ([tanya732](https://github.com/tanya732))

## [v5.0.0-beta.0](https://github.com/auth0/node-auth0/tree/v5.0.0-beta.0) (2025-08-08)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.28.0...v5.0.0-beta.0)

- Complete rewrite of the **Management API client** using Fern code generation
- Significantly improved **TypeScript support** with stronger types and standardized error handling
- Modular **sub-client architecture** for better API discoverability and consistency
- Fully compatible **Authentication API client** — no breaking changes
- Optional **v4.x-compatible legacy client** available at `auth0/legacy`
- Updated **minimum Node.js version** to `^20.19.0 || ^22.12.0 || ^24.0.0`
- Introduced **modern package exports** with support for CommonJS and ESM
- [Migration guide](https://github.com/auth0/node-auth0/blob/v5/v5_MIGRATION_GUIDE.md) available for upgrading from v4.x

## [v4.28.0](https://github.com/auth0/node-auth0/tree/v4.28.0) (2025-08-04)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.27.0...v4.28.0)

**Added**

- Feat: Add Support for Native to Web SSO [\#1141](https://github.com/auth0/node-auth0/pull/1141) ([tanya732](https://github.com/tanya732))
- Feat: Added support for Customize Device Remembrance [\#1138](https://github.com/auth0/node-auth0/pull/1138) ([tanya732](https://github.com/tanya732))
- Add Tenant ACL GA Support [\#1140](https://github.com/auth0/node-auth0/pull/1140) ([tanya732](https://github.com/tanya732))
- Feat/ Add Phone Template Support [\#1139](https://github.com/auth0/node-auth0/pull/1139) ([tanya732](https://github.com/tanya732))
- Added Support for Post Action Request [\#1135](https://github.com/auth0/node-auth0/pull/1135) ([tanya732](https://github.com/tanya732))
- Feat: Support for Log Streaming - Masking PII [\#1134](https://github.com/auth0/node-auth0/pull/1134) ([tanya732](https://github.com/tanya732))

## [v4.27.0](https://github.com/auth0/node-auth0/tree/v4.27.0) (2025-06-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.26.0...v4.27.0)

**Added**

- Added Support for DPOP in Resource Server [\#1132](https://github.com/auth0/node-auth0/pull/1132) ([tanya732](https://github.com/tanya732))
- Added Support for ACUL R7 on GetAllRendering Endpoint [\#1130](https://github.com/auth0/node-auth0/pull/1130) ([tanya732](https://github.com/tanya732))
- Added email_locale field for Create MFA enrollment ticket [\#1129](https://github.com/auth0/node-auth0/pull/1129) ([tanya732](https://github.com/tanya732))
- Added Support for ACUL R7 [\#1128](https://github.com/auth0/node-auth0/pull/1128) ([tanya732](https://github.com/tanya732))
- Added Support for Multiple Custom Domain [\#1109](https://github.com/auth0/node-auth0/pull/1109) ([tanya732](https://github.com/tanya732))

## [v4.26.0](https://github.com/auth0/node-auth0/tree/v4.26.0) (2025-06-20)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.25.0...v4.26.0)

**Added**

- Updated logger [\#1125](https://github.com/auth0/node-auth0/pull/1125) ([tanya732](https://github.com/tanya732))
- Added support for Client Assertions JWT [\#1123](https://github.com/auth0/node-auth0/pull/1123) ([tanya732](https://github.com/tanya732))
- Add `getEnabledConnections` method and related types to `ClientsManager` [\#1122](https://github.com/auth0/node-auth0/pull/1122) ([developerkunal](https://github.com/developerkunal))

## [v4.25.0](https://github.com/auth0/node-auth0/tree/v4.25.0) (2025-06-06)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.24.0...v4.25.0)

**Added**

- Added support for Enabled Client Connections [\#1114](https://github.com/auth0/node-auth0/pull/1114) ([tanya732](https://github.com/tanya732))

## [v4.24.0](https://github.com/auth0/node-auth0/tree/v4.24.0) (2025-06-03)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.23.1...v4.24.0)

**Added**

- Added Support for Limit M2M [\#1100](https://github.com/auth0/node-auth0/pull/1100) ([tanya732](https://github.com/tanya732))
- Added Support for Limit M2M Auth API [\#1107](https://github.com/auth0/node-auth0/pull/1107) ([tanya732](https://github.com/tanya732))

## [v4.23.1](https://github.com/auth0/node-auth0/tree/v4.23.1) (2025-05-20)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.23.0...v4.23.1)

**Added**

- Added support for ACUL Prompt Rendering Endpoint [\#1110](https://github.com/auth0/node-auth0/pull/1110) ([tanya732](https://github.com/tanya732))

## [v4.23.0](https://github.com/auth0/node-auth0/tree/v4.23.0) (2025-05-06)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.22.0...v4.23.0)

**Added**

- Add test for setting the external_id parameter [\#1038](https://github.com/auth0/node-auth0/pull/1038) ([matthewcarroll](https://github.com/matthewcarroll))
- Added policies in clients endpoint (GET/PATCH/POST) [\#1103](https://github.com/auth0/node-auth0/pull/1103) ([tanya732](https://github.com/tanya732))

## [v4.22.0](https://github.com/auth0/node-auth0/tree/v4.22.0) (2025-04-16)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.21.0...v4.22.0)

**Added**

⚠️ BREAKING CHANGES

- Added Support for SS-SSO-FF for Node Auth0 [\#1093](https://github.com/auth0/node-auth0/pull/1093) ([tanya732](https://github.com/tanya732))

> Please look at #1093 PR for changes
> Updated response from Array<Connection> to Array<ConnectionForList> for /connections : 'GET' endpoint

## [v4.21.0](https://github.com/auth0/node-auth0/tree/v4.21.0) (2025-03-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.20.0...v4.21.0)

**Added**

- Add tokenForConnection method to OAuth [\#1083](https://github.com/auth0/node-auth0/pull/1083) ([tusharpandey13](https://github.com/tusharpandey13))
- Added pre-change-password field in attackprotection-manager [\#1096](https://github.com/auth0/node-auth0/pull/1096) ([tanya732](https://github.com/tanya732))
- Added support for Federated Login Connection Tokenset for User [\#1090](https://github.com/auth0/node-auth0/pull/1090) ([tanya732](https://github.com/tanya732))
- Added tenant ACL EA support [\#1091](https://github.com/auth0/node-auth0/pull/1091) ([kushalshit27](https://github.com/kushalshit27))
- Add new language and prompt identifiers to custom text enums [\#1095](https://github.com/auth0/node-auth0/pull/1095) ([kushalshit27](https://github.com/kushalshit27))

## [v4.20.0](https://github.com/auth0/node-auth0/tree/v4.20.0) (2025-03-19)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.19.0...v4.20.0)

**Added**

- Add support for RAR when using CIBA [\#1088](https://github.com/auth0/node-auth0/pull/1088) ([frederikprijck](https://github.com/frederikprijck))
- Get all custom domains paginate support [\#1089](https://github.com/auth0/node-auth0/pull/1089) ([kushalshit27](https://github.com/kushalshit27))

## [v4.19.0](https://github.com/auth0/node-auth0/tree/v4.19.0) (2025-03-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.18.0...v4.19.0)

**Added**

- Added tenant, channel in Branding Phone Providers [\#1085](https://github.com/auth0/node-auth0/pull/1085) ([tanya732](https://github.com/tanya732))
- Added byok support for node auth0 [\#1080](https://github.com/auth0/node-auth0/pull/1080) ([tanya732](https://github.com/tanya732))
- feature/formsCustomText [\#1082](https://github.com/auth0/node-auth0/pull/1082) ([tusharpandey13](https://github.com/tusharpandey13))
- Add Support For Extensibility as Custom Provider in BrandingManager [\#1079](https://github.com/auth0/node-auth0/pull/1079) ([tanya732](https://github.com/tanya732))

## [v4.18.0](https://github.com/auth0/node-auth0/tree/v4.18.0) (2025-01-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.17.0...v4.18.0)

**Added**

- add optional organization parameter in ClientCredentialsGrantRequest of clientCredentialsGrant call of oauth of authenticationClient [\#1075](https://github.com/auth0/node-auth0/pull/1075) ([tusharpandey13](https://github.com/tusharpandey13))
- feature/customTokenExchange [\#1074](https://github.com/auth0/node-auth0/pull/1074) ([tusharpandey13](https://github.com/tusharpandey13))

**Removed**

- remove redundant client_ids parameter from getAll() methood of clientsManager [\#1076](https://github.com/auth0/node-auth0/pull/1076) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.17.0](https://github.com/auth0/node-auth0/tree/v4.17.0) (2025-01-21)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.16.0...v4.17.0)

**Changed**

- updated email template manager, added reset_email_by_code to multiple places [\#1071](https://github.com/auth0/node-auth0/pull/1071) ([tusharpandey13](https://github.com/tusharpandey13))
- feature/customEmailProvider [\#1070](https://github.com/auth0/node-auth0/pull/1070) ([tusharpandey13](https://github.com/tusharpandey13))

**Fixed**

- accept a function as token [\#1069](https://github.com/auth0/node-auth0/pull/1069) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.16.0](https://github.com/auth0/node-auth0/tree/v4.16.0) (2025-01-08)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.15.0...v4.16.0)

**Added**

- CIBA implementation [\#1066](https://github.com/auth0/node-auth0/pull/1066) ([tusharpandey13](https://github.com/tusharpandey13))

**Changed**

- update README for clarity [\#1067](https://github.com/auth0/node-auth0/pull/1067) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.15.0](https://github.com/auth0/node-auth0/tree/v4.15.0) (2024-12-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.14.0...v4.15.0)

**Added**

- ACUL implementation [\#1060](https://github.com/auth0/node-auth0/pull/1060) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.14.0](https://github.com/auth0/node-auth0/tree/v4.14.0) (2024-11-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.13.0...v4.14.0)

**⚠️ BREAKING CHANGES**

- Self Service SSO GA release changes [\#1057](https://github.com/auth0/node-auth0/pull/1057) ([tusharpandey13](https://github.com/tusharpandey13))
    - Please look at [\#1057](https://github.com/auth0/node-auth0/pull/1057) for detailed changes.
    - Method names for various methods in SelfServiceProfilesManager have been changed. The method names now follow standard REST names like create, get, getAll, update, delete.
    - Pagination has been added to response of `getAll` method of SelfServiceProfilesManager.

## [v4.13.0](https://github.com/auth0/node-auth0/tree/v4.13.0) (2024-11-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.12.0...v4.13.0)

**Added**

- CYOK implementation [\#1041](https://github.com/auth0/node-auth0/pull/1041) ([tusharpandey13](https://github.com/tusharpandey13))
- Feature/forms [\#1055](https://github.com/auth0/node-auth0/pull/1055) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.12.0](https://github.com/auth0/node-auth0/tree/v4.12.0) (2024-11-07)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.11.0...v4.12.0)

**Fixed**

- org cc/patch1 [\#1053](https://github.com/auth0/node-auth0/pull/1053) ([tusharpandey13](https://github.com/tusharpandey13))
- parameter name change for Organizations for Client Credentials [\#1052](https://github.com/auth0/node-auth0/pull/1052) ([tusharpandey13](https://github.com/tusharpandey13))
- Remove IGA trigger from e2e test [DXEX-4601] [\#1048](https://github.com/auth0/node-auth0/pull/1048) ([Widcket](https://github.com/Widcket))

## [v4.11.0](https://github.com/auth0/node-auth0/tree/v4.11.0) (2024-11-05)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.10.0...v4.11.0)

**Added**

- Fixed missing endpoints for feature Organizations for Client Credentials changes [\#1046](https://github.com/auth0/node-auth0/pull/1046) ([tusharpandey13](https://github.com/tusharpandey13))
- Creating RL workflow for node-auth0 repo [\#1044](https://github.com/auth0/node-auth0/pull/1044) ([arpit-jn](https://github.com/arpit-jn))

## [v4.10.0](https://github.com/auth0/node-auth0/tree/v4.10.0) (2024-09-10)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.9.0...v4.10.0)

**Added**

- Prompt Partial model changes [\#1035](https://github.com/auth0/node-auth0/pull/1035) ([tusharpandey13](https://github.com/tusharpandey13))
- Add organization support for client credentials to node-auth0 [\#1033](https://github.com/auth0/node-auth0/pull/1033) ([tusharpandey13](https://github.com/tusharpandey13))

## [v4.9.0](https://github.com/auth0/node-auth0/tree/v4.9.0) (2024-08-26)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.8.0...v4.9.0)

**Added**

- Node SDK support for SS-SSO [\#1028](https://github.com/auth0/node-auth0/pull/1028) ([tusharpandey13](https://github.com/tusharpandey13))
- Update Codecov Action with Token [\#1029](https://github.com/auth0/node-auth0/pull/1029) ([developerkunal](https://github.com/developerkunal))

**Changed**

- Update codeowner file with new GitHub team name [\#1025](https://github.com/auth0/node-auth0/pull/1025) ([stevenwong-okta](https://github.com/stevenwong-okta))

## [v4.8.0](https://github.com/auth0/node-auth0/tree/v4.8.0) (2024-08-02)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.7.0...v4.8.0)

**Added**

- Added support for client, tenant and resource level properties related to HRI [\#1024](https://github.com/auth0/node-auth0/pull/1024) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Added support for users getSessions & getRefreshTokens endpoint in management api client [\#1021](https://github.com/auth0/node-auth0/pull/1021) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Added support for Session & Refresh token in management api client [\#1019](https://github.com/auth0/node-auth0/pull/1019) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))

## [v4.7.0](https://github.com/auth0/node-auth0/tree/v4.7.0) (2024-07-08)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.6.0...v4.7.0)

**Added**

- Support SCIM features. [\#1016](https://github.com/auth0/node-auth0/pull/1016) ([nandan-bhat](https://github.com/nandan-bhat))

## [v4.6.0](https://github.com/auth0/node-auth0/tree/v4.6.0) (2024-06-20)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.5.0...v4.6.0)

**Added**

- Added enabled_clients in connection interface [\#1014](https://github.com/auth0/node-auth0/pull/1014) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))

**Fixed**

- Fixed bugs in the EXAMPLES.md's code snippets [\#994](https://github.com/auth0/node-auth0/pull/994) ([grjan7](https://github.com/grjan7))

**Security**

- Bump braces from 3.0.2 to 3.0.3 [\#1010](https://github.com/auth0/node-auth0/pull/1010) ([dependabot[bot]](https://github.com/apps/dependabot))

## [v4.5.0](https://github.com/auth0/node-auth0/tree/v4.5.0) (2024-06-14)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.4.1...v4.5.0)

**Changed**

- Support signing up with organization membership. [\#1012](https://github.com/auth0/node-auth0/pull/1012) ([nandan-bhat](https://github.com/nandan-bhat))

**⚠️ BREAKING CHANGES**

- Changes to `ResourceServer` interfaces (`ResourceServerTokenDialectEnum`, `ResourceServerCreateTokenDialectEnum` and `ResourceServerUpdateTokenDialectEnum`). [\#1012](https://github.com/auth0/node-auth0/pull/1012) ([nandan-bhat](https://github.com/nandan-bhat))
    - The key `token` is changed to `access_token`.
    - The key `token_authz` is changed to `access_token_authz`.

## [v4.4.1](https://github.com/auth0/node-auth0/tree/v4.4.1) (2024-06-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.4.0...v4.4.1)

**Fixed**

- fix: Fixed undici-types error by updating the dependecy [\#1008](https://github.com/auth0/node-auth0/pull/1008) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))

## [v4.4.0](https://github.com/auth0/node-auth0/tree/v4.4.0) (2024-05-07)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.3.1...v4.4.0)

**Added**

- Added new values of token_dialect in management api generated section [\#1003](https://github.com/auth0/node-auth0/pull/1003) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Added changes to support mTLS authentication [\#1002](https://github.com/auth0/node-auth0/pull/1002) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Added additional request parameter to support PAR with JAR requests [\#995](https://github.com/auth0/node-auth0/pull/995) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Added new authorization_details parameter to support RAR requests [\#997](https://github.com/auth0/node-auth0/pull/997) ([gyaneshgouraw-okta](https://github.com/gyaneshgouraw-okta))
- Bump jose from 4.14.4 to 4.15.5 [\#993](https://github.com/auth0/node-auth0/pull/993) ([dependabot[bot]](https://github.com/apps/dependabot))

## [v4.3.1](https://github.com/auth0/node-auth0/tree/v4.3.1) (2024-02-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.3.0...v4.3.1)

**Changed**

- Add support for show_as_button on organization connections [\#988](https://github.com/auth0/node-auth0/pull/988) ([frederikprijck](https://github.com/frederikprijck))

## [v4.3.0](https://github.com/auth0/node-auth0/tree/v4.3.0) (2024-01-31)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.2.0...v4.3.0)

**Added**

- Add support for prompt partials [\#985](https://github.com/auth0/node-auth0/pull/985) ([frederikprijck](https://github.com/frederikprijck))

## [v4.2.0](https://github.com/auth0/node-auth0/tree/v4.2.0) (2023-12-07)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.1.0...v4.2.0)

**Added**

- Add support for Pushed Authorization Requests [\#973](https://github.com/auth0/node-auth0/pull/973) ([frederikprijck](https://github.com/frederikprijck))

## [v4.1.0](https://github.com/auth0/node-auth0/tree/v4.1.0) (2023-10-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.2...v4.1.0)

**Added**

- [SDK-4646] Add MFA tenant setting and handle deprecations [\#960](https://github.com/auth0/node-auth0/pull/960) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v4.0.2](https://github.com/auth0/node-auth0/tree/v4.0.2) (2023-10-25)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.1...v4.0.2)

**Changed**

- Export models that are using in the runtime [\#954](https://github.com/auth0/node-auth0/pull/954) ([frederikprijck](https://github.com/frederikprijck))
- Type errorCode as possibly undefined [\#953](https://github.com/auth0/node-auth0/pull/953) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.1](https://github.com/auth0/node-auth0/tree/v4.0.1) (2023-09-15)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0...v4.0.1)

**Fixed**

- Ensure to pass-trough options to TokenProvider [\#938](https://github.com/auth0/node-auth0/pull/938) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0](https://github.com/auth0/node-auth0/tree/v4.0.0) (2023-09-14)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.7.1...v4.0.0)

This release brings a variety of exciting new features and improvements, including:

- Rewritten from the ground up in TypeScript
- Types for methods, request parameters, bodies, errors and responses
- Customisable modern networking stack

This release also drops support for Node <18. See the [Migration Guide](https://github.com/auth0/node-auth0/blob/master/v4_MIGRATION_GUIDE.md) for more information.

## [v4.0.0-beta.10](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.10) (2023-09-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.9...v4.0.0-beta.10)

**Fixed**

- [SDK-4548] Support optional responses [\#928](https://github.com/auth0/node-auth0/pull/928) ([adamjmcgrath](https://github.com/adamjmcgrath))
- mark user_id as required for grants.deleteByUserId [\#930](https://github.com/auth0/node-auth0/pull/930) ([frederikprijck](https://github.com/frederikprijck))
- add fields and include_fields to organization.getMembers [\#929](https://github.com/auth0/node-auth0/pull/929) ([frederikprijck](https://github.com/frederikprijck))
- add pagination overloads to `client.getAll()` [\#931](https://github.com/auth0/node-auth0/pull/931) ([frederikprijck](https://github.com/frederikprijck))

## [v3.7.1](https://github.com/auth0/node-auth0/tree/v3.7.1) (2023-09-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.7.0...v3.7.1)

**Fixed**

- fix: ManagementTokenProvider should also respect the keepAlive config option [\#927](https://github.com/auth0/node-auth0/pull/927) ([alaczi](https://github.com/alaczi))

## [v4.0.0-beta.9](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.9) (2023-09-06)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.8...v4.0.0-beta.9)

**⚠️ BREAKING CHANGES**

- Rename fetch option, add request examples [\#923](https://github.com/auth0/node-auth0/pull/923) ([adamjmcgrath](https://github.com/adamjmcgrath))
- Change client id params to client_id [\#924](https://github.com/auth0/node-auth0/pull/924) ([adamjmcgrath](https://github.com/adamjmcgrath))

**Fixed**

- Avoid optional properties on responses where possible [\#921](https://github.com/auth0/node-auth0/pull/921) ([frederikprijck](https://github.com/frederikprijck))

## [v3.7.0](https://github.com/auth0/node-auth0/tree/v3.7.0) (2023-08-29)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.6.0...v3.7.0)

**Added**

- feat: add configuration for using persistent connections [\#919](https://github.com/auth0/node-auth0/pull/919) ([alaczi](https://github.com/alaczi))

## [v3.6.1](https://github.com/auth0/node-auth0/tree/v3.6.1) (2023-08-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.6.0...v3.6.1)

**Changed**

- Support providing Organization when resetting password [\#892](https://github.com/auth0/node-auth0/pull/892) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0-beta.8](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.8) (2023-08-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.7...v4.0.0-beta.8)

**Fixed**

- Update AttackProtection response and general types [\#911](https://github.com/auth0/node-auth0/pull/911) ([frederikprijck](https://github.com/frederikprijck))
- Fix default condition should be the last one [\#915](https://github.com/auth0/node-auth0/pull/915) ([frederikprijck](https://github.com/frederikprijck))
- Fix trigger_id types for actions [\#914](https://github.com/auth0/node-auth0/pull/914) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0-beta.7](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.7) (2023-08-16)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.6...v4.0.0-beta.7)

**⚠️ BREAKING CHANGES**

- [SDK-4485] Use native fetch, drop Node 16 support [\#906](https://github.com/auth0/node-auth0/pull/906) ([adamjmcgrath](https://github.com/adamjmcgrath))
- Do not expose a grant method [\#904](https://github.com/auth0/node-auth0/pull/904) ([frederikprijck](https://github.com/frederikprijck))
- Only allow confidential clients [\#905](https://github.com/auth0/node-auth0/pull/905) ([frederikprijck](https://github.com/frederikprijck))

**Added**

- Support providing Organization when resetting password [\#893](https://github.com/auth0/node-auth0/pull/893) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Improve ESM and CJS support [\#902](https://github.com/auth0/node-auth0/pull/902) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0-beta.6](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.6) (2023-07-19)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.5...v4.0.0-beta.6)

**Changed**

- Update managers [\#883](https://github.com/auth0/node-auth0/pull/883) ([frederikprijck](https://github.com/frederikprijck))
- Handle duplicate user sign up [\#886](https://github.com/auth0/node-auth0/pull/886) ([frederikprijck](https://github.com/frederikprijck))

**Added**

- Support Organization Name [\#885](https://github.com/auth0/node-auth0/pull/885) ([frederikprijck](https://github.com/frederikprijck))
- Add support for userinfo endpoint [\#872](https://github.com/auth0/node-auth0/pull/872) ([frederikprijck](https://github.com/frederikprijck))
- Support custom parameters with Authorization Code and Refresh Token Grants [\#889](https://github.com/auth0/node-auth0/pull/889) ([frederikprijck](https://github.com/frederikprijck))

## [v3.6.0](https://github.com/auth0/node-auth0/tree/v3.6.0) (2023-07-18)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.5.0...v3.6.0)

**Added**

- Support Organization Name [\#884](https://github.com/auth0/node-auth0/pull/884) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Do not lowercase org_name claim [\#887](https://github.com/auth0/node-auth0/pull/887) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0-beta.5](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.5) (2023-06-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.4...v4.0.0-beta.5)

**Fixed**

- Fix issue with TS rewriting fetch dynamic imports [\#878](https://github.com/auth0/node-auth0/pull/878) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v4.0.0-beta.4](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.4) (2023-06-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.3...v4.0.0-beta.4)

**Added**

- Upgrade to fetch 3 [\#876](https://github.com/auth0/node-auth0/pull/876) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.5.0](https://github.com/auth0/node-auth0/tree/v3.5.0) (2023-06-26)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.4.0...v3.5.0)

**Added**

- Add option to pass x-request-language header for passwordless [\#873](https://github.com/auth0/node-auth0/pull/873) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v4.0.0-beta.3](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.3) (2023-05-19)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.2...v4.0.0-beta.3)

**Fixed**

- Fix void responses in Beta types [\#864](https://github.com/auth0/node-auth0/pull/864) ([adamjmcgrath](https://github.com/adamjmcgrath))
- Fix: add missing endpoint and model properties [\#866](https://github.com/auth0/node-auth0/pull/866) ([frederikprijck](https://github.com/frederikprijck))

## [v4.0.0-beta.2](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.2) (2023-05-18)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v4.0.0-beta.1...v4.0.0-beta.2)

**Fixed**

- Fix types exports [\#860](https://github.com/auth0/node-auth0/pull/860) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v4.0.0-beta.1](https://github.com/auth0/node-auth0/tree/v4.0.0-beta.1) (2023-05-15)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.4.0...v4.0.0-beta.1)

- Rewritten from the ground up in TypeScript
- Full TypeScript coverage of methods, request paramters, bodies, errors and responses
- Customisable modern networking stack

## [v3.4.0](https://github.com/auth0/node-auth0/tree/v3.4.0) (2023-05-05)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.3.0...v3.4.0)

**Added**

- feat: allow to pass a method as token [\#793](https://github.com/auth0/node-auth0/pull/793) ([KillianHmyd](https://github.com/KillianHmyd))

**Fixed**

- Fix ESM [\#828](https://github.com/auth0/node-auth0/pull/828) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.3.0](https://github.com/auth0/node-auth0/tree/v3.3.0) (2023-03-14)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.2.0...v3.3.0)

**Added**

- [SDK-4013] Add API2 Factor Management Endpoints [\#791](https://github.com/auth0/node-auth0/pull/791) ([adamjmcgrath](https://github.com/adamjmcgrath))
- ESM support [\#784](https://github.com/auth0/node-auth0/pull/784) ([btakita](https://github.com/btakita))

## [v3.2.0](https://github.com/auth0/node-auth0/tree/v3.2.0) (2023-02-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.1.2...v3.2.0)

**Added**

- Add DELETE /api/v2/users/{id}/authenticators [\#785](https://github.com/auth0/node-auth0/pull/785) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.1.2](https://github.com/auth0/node-auth0/tree/v3.1.2) (2023-01-25)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.1.1...v3.1.2)

**Fixed**

- Add support for proxy in AuthenticationClient [\#779](https://github.com/auth0/node-auth0/pull/779) ([frederikprijck](https://github.com/frederikprijck))

## [v3.1.1](https://github.com/auth0/node-auth0/tree/v3.1.1) (2023-01-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.1.0...v3.1.1)

**Fixed**

- bump-jwks-rsa [\#776](https://github.com/auth0/node-auth0/pull/776) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.1.0](https://github.com/auth0/node-auth0/tree/v3.1.0) (2023-01-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.0.1...v3.1.0)

**Added**

- [SDK-3868] Add support for managing client credentials [\#774](https://github.com/auth0/node-auth0/pull/774) ([adamjmcgrath](https://github.com/adamjmcgrath))
- [SDK-3856] Add `client_assertion` to authenticate clients [\#761](https://github.com/auth0/node-auth0/pull/761) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.0.1](https://github.com/auth0/node-auth0/tree/v3.0.1) (2022-12-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v3.0.0...v3.0.1)

**Fixed**

- bump jwks-rsa [\#769](https://github.com/auth0/node-auth0/pull/769) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v3.0.0](https://github.com/auth0/node-auth0/tree/v3.0.0) (2022-12-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.44.1...v3.0.0)

**⚠️ BREAKING CHANGES**

- Update jsonwebtoken [\#766](https://github.com/auth0/node-auth0/pull/766) ([adamjmcgrath](https://github.com/adamjmcgrath))

This release drops support for Node versions <14.

## [v2.44.1](https://github.com/auth0/node-auth0/tree/v2.44.1) (2022-12-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.44.0...v2.44.1)

**Fixed**

- Prevent calling the callback more than once [\#759](https://github.com/auth0/node-auth0/pull/759) ([snocorp](https://github.com/snocorp))

## [v2.44.0](https://github.com/auth0/node-auth0/tree/v2.44.0) (2022-10-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.43.0...v2.44.0)

**Added**

- [SDK-3653] Add proxy support to Management Client [\#747](https://github.com/auth0/node-auth0/pull/747) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v2.43.0](https://github.com/auth0/node-auth0/tree/v2.43.0) (2022-10-10)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.42.0...v2.43.0)

**Added**

- Add option to include response headers in the result [\#744](https://github.com/auth0/node-auth0/pull/744) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v2.42.0](https://github.com/auth0/node-auth0/tree/v2.42.0) (2022-05-23)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.41.0...v2.42.0)

**Added**

- chore: add branding theme routes [\#725](https://github.com/auth0/node-auth0/pull/725) ([alejofernandez](https://github.com/alejofernandez))

## [v2.41.0](https://github.com/auth0/node-auth0/tree/v2.41.0) (2022-05-20)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.40.0...v2.41.0)

**Added**

- Added ClientsManager.rotateClientSecret method [\#721](https://github.com/auth0/node-auth0/pull/721) ([sbmelvin](https://github.com/sbmelvin))

## [v2.40.0](https://github.com/auth0/node-auth0/tree/v2.40.0) (2022-02-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.39.0...v2.40.0)

**Added**

- [CAUTH-1270]: feat(attack protection): add three features (bf, sipt, bpd) [\#705](https://github.com/auth0/node-auth0/pull/705) ([sdwvit](https://github.com/sdwvit))

## [v2.39.0](https://github.com/auth0/node-auth0/tree/v2.39.0) (2022-01-31)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.38.1...v2.39.0)

**Added**

- feat: update draft deploy [\#702](https://github.com/auth0/node-auth0/pull/702) ([TwelveNights](https://github.com/TwelveNights))

## [v2.38.1](https://github.com/auth0/node-auth0/tree/v2.38.1) (2022-01-27)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.38.0...v2.38.1)

**Fixed**

- Fix wrong property in `assignRolestoUser` [\#700](https://github.com/auth0/node-auth0/pull/700) ([adamjmcgrath](https://github.com/adamjmcgrath))
- signIn method should provide using audience prop in userData [\#699](https://github.com/auth0/node-auth0/pull/699) ([maxism](https://github.com/maxism))

## [v2.38.0](https://github.com/auth0/node-auth0/tree/v2.38.0) (2022-01-26)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.37.0...v2.38.0)

**Changed**

- refactor to es6 syntax with classes [\#665](https://github.com/auth0/node-auth0/pull/665) ([hornta](https://github.com/hornta))

**Fixed**

- [SDK-3030] Wrong url when doing assign users with a callback [\#686](https://github.com/auth0/node-auth0/pull/686) ([adamjmcgrath](https://github.com/adamjmcgrath))

## [v2.37.0](https://github.com/auth0/node-auth0/tree/v2.37.0) (2021-10-14)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.36.2...v2.37.0)

**Added**

- Add support for checking connection status [\#662](https://github.com/auth0/node-auth0/pull/662) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Fix undefined tokenProvider when access token is provided. [\#642](https://github.com/auth0/node-auth0/pull/642) ([Gilighost](https://github.com/Gilighost))

## [v2.36.2](https://github.com/auth0/node-auth0/tree/v2.36.2) (2021-09-20)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.36.1...v2.36.2)

**Security**

- [Snyk] Security upgrade rest-facade from 1.13.0 to 1.13.1 [\#653](https://github.com/auth0/node-auth0/pull/653) ([snyk-bot](https://github.com/snyk-bot))
- [Snyk] Security upgrade axios from 0.21.1 to 0.21.3 [\#649](https://github.com/auth0/node-auth0/pull/649) ([snyk-bot](https://github.com/snyk-bot))

## [v2.36.1](https://github.com/auth0/node-auth0/tree/v2.36.1) (2021-07-28)

**Fixed**

- Fix docs for rate limit default maxRetries [\#640](https://github.com/auth0/node-auth0/pull/640) ([jimmyjames](https://github.com/jimmyjames))
- Fix updateCustomTextByLanguage [\#638](https://github.com/auth0/node-auth0/pull/638) ([davidpatrick](https://github.com/davidpatrick))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.36.0...v2.36.1)

## [v2.36.0](https://github.com/auth0/node-auth0/tree/v2.36.0) (2021-07-23)

**Added**

- [SDK-2666] Update endpoint methods to document allowance of 'from' and 'take' checkpoint pagination parameters [\#634](https://github.com/auth0/node-auth0/pull/634) ([evansims](https://github.com/evansims))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.35.1...v2.36.0)

## [v2.35.1](https://github.com/auth0/node-auth0/tree/v2.35.1) (2021-06-21)

**Fixed**

- Update `setUniversalLoginTemplate` example to correctly reflect documentation [\#624](https://github.com/auth0/node-auth0/pull/624) ([mendhak](https://github.com/mendhak))
- Use id instead of action_id as per the mgmt api. [\#622](https://github.com/auth0/node-auth0/pull/622) ([stevezau](https://github.com/stevezau))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.35.0...v2.35.1)

## [v2.35.0](https://github.com/auth0/node-auth0/tree/v2.35.0) (2021-05-17)

**Added**

- Add method to verify OTP received via email [\#620](https://github.com/auth0/node-auth0/pull/620) ([alexesprit](https://github.com/alexesprit))
- [actionsManager] Adding new Actions Managment APIs [\#570](https://github.com/auth0/node-auth0/pull/570) ([shushen](https://github.com/shushen))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.34.2...v2.35.0)

## [v2.34.2](https://github.com/auth0/node-auth0/tree/v2.34.2) (2021-04-12)

**Fixed**

- [SDK-2484] Encode user ids on patch/update/delete [\#608](https://github.com/auth0/node-auth0/pull/608) ([davidpatrick](https://github.com/davidpatrick))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.34.1...v2.34.2)

## [v2.34.1](https://github.com/auth0/node-auth0/tree/v2.34.1) (2021-04-01)

**Fixed**

- Small fix to ManagementTokenProvider Cache [\#604](https://github.com/auth0/node-auth0/pull/604) ([davidpatrick](https://github.com/davidpatrick))

**Security**

- Bump y18n from 4.0.0 to 4.0.1 [\#602](https://github.com/auth0/node-auth0/pull/602) ([dependabot-preview](https://github.com/dependabot-preview))
- Security upgrade jwks-rsa from 1.10.0 to 1.12.1 [\#601](https://github.com/auth0/node-auth0/pull/601) ([snyk-bot](https://github.com/snyk-bot))

## [v2.34.0](https://github.com/auth0/node-auth0/tree/v2.34.0) (2021-03-24)

**Added**

- feat(orgs): Support Organization feature [\#592](https://github.com/auth0/node-auth0/pull/592) ([mcastany](https://github.com/mcastany))
- Org idtoken validation support [\#597](https://github.com/auth0/node-auth0/pull/597) ([davidpatrick](https://github.com/davidpatrick))
- Allow passwordless SMS code verification to use token endpoint [\#591](https://github.com/auth0/node-auth0/pull/591) ([jimmyjames](https://github.com/jimmyjames))

**Changed**

- Doc Updates [\#599](https://github.com/auth0/node-auth0/pull/599) ([davidpatrick](https://github.com/davidpatrick))
- Update get role users docs [\#587](https://github.com/auth0/node-auth0/pull/587) ([jhiner](https://github.com/jhiner))
- revokeRefreshToken method is missing in docs [\#584](https://github.com/auth0/node-auth0/issues/584)

**Security**

- [Security] Bump elliptic from 6.5.3 to 6.5.4 [\#589](https://github.com/auth0/node-auth0/pull/589) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.33.0...v2.34.0)

## [v2.33.0](https://github.com/auth0/node-auth0/tree/v2.33.0) (2021-02-05)

**Added**

- feat: add revokeRefreshToken [\#579](https://github.com/auth0/node-auth0/pull/579) ([andreafspeziale](https://github.com/andreafspeziale))
- ULP-2609/ULP-2914: add page templates support to /branding [\#574](https://github.com/auth0/node-auth0/pull/574) ([sebadoom](https://github.com/sebadoom))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.32.0...v2.33.0)

## [v2.32.0](https://github.com/auth0/node-auth0/tree/v2.32.0) (2021-01-21)

**Added**

- Additional options on getByEmail [SDK-2268][\#577](https://github.com/auth0/node-auth0/pull/577) ([davidpatrick](https://github.com/davidpatrick))
- [SDK-2261] Add forwardFor support to passwordless calls [\#576](https://github.com/auth0/node-auth0/pull/576) ([frederikprijck](https://github.com/frederikprijck))
- Adding Support for Guardian factor settings endpoints [\#569](https://github.com/auth0/node-auth0/pull/569) ([JayHelton](https://github.com/JayHelton))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.31.1...v2.32.0)

## [v2.31.1](https://github.com/auth0/node-auth0/tree/v2.31.1) (2021-01-05)

**Fixed**

- Expose getJobErrors to management client [\#563](https://github.com/auth0/node-auth0/pull/563) ([davidaubin19](https://github.com/davidaubin19))
- Fix passing a custom User-Agent to Axios. [\#562](https://github.com/auth0/node-auth0/pull/562) ([djanowski](https://github.com/djanowski))
- Expose assignUsersToRole to ManagementClient [\#561](https://github.com/auth0/node-auth0/pull/561) ([davidaubin19](https://github.com/davidaubin19))

**Security**

- [Security] Bump axios from 0.19.2 to 0.21.1 [\#565](https://github.com/auth0/node-auth0/pull/565) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.31.0...v2.31.1)

## [v2.31.0](https://github.com/auth0/node-auth0/tree/v2.31.0) (2020-12-08)

**Added**

- Updated documentation on Link Users [\#558](https://github.com/auth0/node-auth0/pull/558) ([davidpatrick](https://github.com/davidpatrick))
- Add support for new passwordless endpoint [\#556](https://github.com/auth0/node-auth0/pull/556) ([nbandarchi](https://github.com/nbandarchi))

**Fixed**

- Adds importUsersJob to ManagementClient [\#553](https://github.com/auth0/node-auth0/pull/553) ([mikemeerschaert](https://github.com/mikemeerschaert))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.30.0...v2.31.0)

## [v2.30.0](https://github.com/auth0/node-auth0/tree/v2.30.0) (2020-10-22)

**Added**

- Provide headers on mgmt token fetch [\#543](https://github.com/auth0/node-auth0/pull/543) ([davidpatrick](https://github.com/davidpatrick))

**Changed**

- [SDK-1975] Use exponential backoff rather than rate limit headers [\#538](https://github.com/auth0/node-auth0/pull/538) ([adamjmcgrath](https://github.com/adamjmcgrath))

**Fixed**

- Bumps Rest-Facade Dependencies [\#542](https://github.com/auth0/node-auth0/pull/542) ([davidpatrick](https://github.com/davidpatrick))
- Fix deprecation warning in importUserJobs [\#537](https://github.com/auth0/node-auth0/pull/537) ([JCQuintas](https://github.com/JCQuintas))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.29.0...v2.30.0)

## [v2.29.0](https://github.com/auth0/node-auth0/tree/v2.29.0) (2020-09-23)

**Added**

- Adding support for prompts and custom texts [\#533](https://github.com/auth0/node-auth0/pull/533) ([davidpatrick](https://github.com/davidpatrick))
- Adding call to invalidate all remembered browsers. [\#528](https://github.com/auth0/node-auth0/pull/528) ([tandrup](https://github.com/tandrup))
- Adding docs for secondary and federated identity email verification [\#519](https://github.com/auth0/node-auth0/pull/519) ([jimmyjames](https://github.com/jimmyjames))

**Changed**

- Update dependencies [\#535](https://github.com/auth0/node-auth0/pull/535) ([davidpatrick](https://github.com/davidpatrick))
- Update jwks-rsa dependency to avoid DeprecationWarning Buffer() [\#534](https://github.com/auth0/node-auth0/pull/534) ([jalie](https://github.com/jalie))

**Security**

- [Security] Bump node-fetch from 2.6.0 to 2.6.1 [\#532](https://github.com/auth0/node-auth0/pull/532) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.28.0...v2.29.0)

## [v2.28.0](https://github.com/auth0/node-auth0/tree/v2.28.0) (2020-08-27)

**Added**

- Added support for Log Streams [\#518](https://github.com/auth0/node-auth0/pull/518) ([cv711](https://github.com/cv711))

**Removed**

- Remove bluebird [\#520](https://github.com/auth0/node-auth0/pull/520) ([mattiasnixell](https://github.com/mattiasnixell))

**Security**

- [Security] Bump elliptic from 6.5.2 to 6.5.3 [\#521](https://github.com/auth0/node-auth0/pull/521) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.27.1...v2.28.0)

## [v2.27.1](https://github.com/auth0/node-auth0/tree/v2.27.1) (2020-07-23)

**Changed**

- Use [REDACTED] instead of [SANITIZED] when cleaning errors [\#515](https://github.com/auth0/node-auth0/pull/515) ([jimmyjames](https://github.com/jimmyjames))

**Security**

- Sanitize Headers on Errors [\#507](https://github.com/auth0/node-auth0/pull/507) ([jimmyjames](https://github.com/jimmyjames))
- Bump lodash from 4.17.15 to 4.17.19 [\#506](https://github.com/auth0/node-auth0/pull/506) ([dependabot[bot]](https://github.com/apps/dependabot))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.27.0...v2.27.1)

## [v2.27.0](https://github.com/auth0/node-auth0/tree/v2.27.0) (2020-06-30)

**Added**

- feat(migrations): adds migrations manager [\#503](https://github.com/auth0/node-auth0/pull/503) ([CriGoT](https://github.com/CriGoT))
- Added deleteUserByEmail to ConnectionsManager [\#502](https://github.com/auth0/node-auth0/pull/502) ([MatthewBacalakis](https://github.com/MatthewBacalakis))
- feat(guardian): support policies, selected-provider, message-types methods [MFA-310][\#501](https://github.com/auth0/node-auth0/pull/501) ([pmalouin](https://github.com/pmalouin))

**Fixed**

- fix: management methods throwing error on access [\#500](https://github.com/auth0/node-auth0/pull/500) ([pmalouin](https://github.com/pmalouin))
- fix: guardian-related code examples [\#499](https://github.com/auth0/node-auth0/pull/499) ([pmalouin](https://github.com/pmalouin))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.26.0...v2.27.0)

## [v2.26.0](https://github.com/auth0/node-auth0/tree/v2.26.0) (2020-06-05)

**Added**

- JobsManager handling importUsers response payload [\#492](https://github.com/auth0/node-auth0/pull/492) ([davidpatrick](https://github.com/davidpatrick))

**Deprecated**

- Deprecate importUsers in favor of importUsersJob [\#494](https://github.com/auth0/node-auth0/pull/494) ([davidpatrick](https://github.com/davidpatrick))

**Fixed**

- Bump codecov - npm audit fix [\#495](https://github.com/auth0/node-auth0/pull/495) ([davidpatrick](https://github.com/davidpatrick))

**Security**

- Fixes dependency vulnerabilities from webpack [\#498](https://github.com/auth0/node-auth0/pull/498) ([davidpatrick](https://github.com/davidpatrick))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.25.1...v2.26.0)

## [v2.25.1](https://github.com/auth0/node-auth0/tree/v2.25.1) (2020-05-03)

**Fixed**

- Return response.data where Axios is used [\#484](https://github.com/auth0/node-auth0/pull/484) ([taylorbryant](https://github.com/taylorbryant))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.25.0...v2.25.1)

## [v2.25.0](https://github.com/auth0/node-auth0/tree/v2.25.0) (2020-04-29)

**Changed**

- Deprecate Request lib [\#475](https://github.com/auth0/node-auth0/pull/475) ([davidpatrick](https://github.com/davidpatrick))

**Fixed**

- Fix typos [\#480](https://github.com/auth0/node-auth0/pull/480) ([pgrimaud](https://github.com/pgrimaud))
- Update getRulesConfigs docs to include callback [\#473](https://github.com/auth0/node-auth0/pull/473) ([akvamalin](https://github.com/akvamalin))

**Security**

- Dependency bump [\#481](https://github.com/auth0/node-auth0/pull/481) ([davidpatrick](https://github.com/davidpatrick))
- [Security] Bump acorn from 6.2.1 to 6.4.1 [\#471](https://github.com/auth0/node-auth0/pull/471) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.24.0...v2.25.0)

## [v2.24.0](https://github.com/auth0/node-auth0/tree/v2.24.0) (2020-03-06)

**Fixed**

- Update and fix JSDocs related to JobsManager [\#469](https://github.com/auth0/node-auth0/pull/469) ([orangain](https://github.com/orangain))
- Fixes test on supportedAlgorithms [\#466](https://github.com/auth0/node-auth0/pull/466) ([davidpatrick](https://github.com/davidpatrick))
- Fixes calls on passwordless endpoints [\#465](https://github.com/auth0/node-auth0/pull/465) ([davidpatrick](https://github.com/davidpatrick))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.23.0...v2.24.0)

## [v2.23.0](https://github.com/auth0/node-auth0/tree/v2.23.0) (2020-02-21)

**Added**

- [DXEX-455] Allow custom headers to be set in Management/Auth Clients. [\#460](https://github.com/auth0/node-auth0/pull/460) ([seejee](https://github.com/seejee))

**Changed**

- Updates node-jwks-rsa [\#461](https://github.com/auth0/node-auth0/pull/461) ([davidpatrick](https://github.com/davidpatrick))

**Fixed**

- Update lru-memoizer dependency to avoid DeprecationWarning Buffer() [\#459](https://github.com/auth0/node-auth0/pull/459) ([jalie](https://github.com/jalie))
- getUsersInRole Docs [\#457](https://github.com/auth0/node-auth0/pull/457) ([davidpatrick](https://github.com/davidpatrick))

**Security**

- [Security] Bump codecov from 3.5.0 to 3.6.5 [\#462](https://github.com/auth0/node-auth0/pull/462) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.22.0...v2.23.0)

## [v2.22.0](https://github.com/auth0/node-auth0/tree/v2.22.0) (2020-01-24)

**Added**

- Support for Hooks API [\#440](https://github.com/auth0/node-auth0/pull/440) ([astanciu](https://github.com/astanciu))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.21.0...v2.22.0)

## [v2.21.0](https://github.com/auth0/node-auth0/tree/v2.21.0) (2020-01-15)

**Added**

- Improved OIDC compliance [\#446](https://github.com/auth0/node-auth0/pull/446) ([davidpatrick](https://github.com/davidpatrick))

**Changed**

- Add client secret to refreshToken and remove ID token validation [\#433](https://github.com/auth0/node-auth0/pull/433) ([joshcanhelp](https://github.com/joshcanhelp))

**Security**

- [Security] Bump handlebars from 4.1.2 to 4.5.3 [\#441](https://github.com/auth0/node-auth0/pull/441) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))
- Update rest-facade dependency [\#436](https://github.com/auth0/node-auth0/pull/436) ([joshcanhelp](https://github.com/joshcanhelp))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.20.0...v2.21.0)

## [v2.20.0](https://github.com/auth0/node-auth0/tree/v2.20.0) (2019-09-17)

**Added**

- expose createEmailTemplate, getEmailTemplate, updateEmailTemplates vi… [\#416](https://github.com/auth0/node-auth0/pull/416) ([rameshanandakrishnan](https://github.com/rameshanandakrishnan))

**Security**

- Sanitize Error Request Data [\#424](https://github.com/auth0/node-auth0/pull/424) ([davidpatrick](https://github.com/davidpatrick))
- [Security] Bump mixin-deep from 1.3.1 to 1.3.2 [\#421](https://github.com/auth0/node-auth0/pull/421) ([dependabot-preview[bot]](https://github.com/apps/dependabot-preview))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.19.0...v2.20.0)

## [v2.18.1](https://github.com/auth0/node-auth0/tree/v2.19.0) (2019-08-08)

**Added**

- Implement auth0-forwarded-for header passing in Authentication Client [\#401](https://github.com/auth0/node-auth0/pull/401) ([kjarmicki](https://github.com/kjarmicki))

**Changed**

- Improve JobManager (get errors + parse error message when importing users) [\#407](https://github.com/auth0/node-auth0/pull/407) ([jbauth0](https://github.com/jbauth0))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.18.1...v2.19.0)

## [v2.18.0](https://github.com/auth0/node-auth0/tree/v2.18.1) (2019-07-23)

**Changed**

- Encode id param on GET [\#374](https://github.com/auth0/node-auth0/pull/374) ([luisrudge](https://github.com/luisrudge))

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.18.0...v2.18.1)

## [v2.18.0](https://github.com/auth0/node-auth0/tree/v2.18.0) (2019-06-26)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.17.1...v2.18.0)

**Added**

- Add Management API support for Branding and Prompts endpoints. [\#370](https://github.com/auth0/node-auth0/pull/370) ([chrisscott](https://github.com/chrisscott))

## [v2.17.1](https://github.com/auth0/node-auth0/tree/v2.17.1) (2019-05-22)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.17.0...v2.17.1)

**Fixed**

- Fix telemetry header [\#362](https://github.com/auth0/node-auth0/pull/362) ([lbalmaceda](https://github.com/lbalmaceda))

## [v2.17.0](https://github.com/auth0/node-auth0/tree/v2.17.0) (2019-04-15)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.16.0...v2.17.0)

**Added**

- Add method to assign users to a role [\#348](https://github.com/auth0/node-auth0/pull/348) ([pushpabrol](https://github.com/pushpabrol))
- Add support for roles and permissions [\#344](https://github.com/auth0/node-auth0/pull/344) ([pushpabrol](https://github.com/pushpabrol))

## [v2.16.0](https://github.com/auth0/node-auth0/tree/v2.16.0) (2019-03-18)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.15.0...v2.16.0)

**Added**

- Add support for Auth0 Grants [\#343](https://github.com/auth0/node-auth0/pull/343) ([jsmpereira](https://github.com/jsmpereira))

## [v2.15.0](https://github.com/auth0/node-auth0/tree/v2.15.0) (2019-03-11)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.14.0...v2.15.0)

**Added**

- Add users-exports endpoint [\#340](https://github.com/auth0/node-auth0/pull/340) ([arjenvanderende](https://github.com/arjenvanderende))

**Fixed**

- Don't validate id_token when alg is HS256 and there is no clientSecret [\#330](https://github.com/auth0/node-auth0/pull/330) ([luisrudge](https://github.com/luisrudge))

## [v2.14.0](https://github.com/auth0/node-auth0/tree/v2.14.0) (2018-11-12)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.13.0...v2.14.0)

**Added**

- Add method to refresh a token using a refresh_token [\#313](https://github.com/auth0/node-auth0/pull/313) ([modeswitch](https://github.com/modeswitch))
- Add all Guardian APIs [\#311](https://github.com/auth0/node-auth0/pull/311) ([stevezau](https://github.com/stevezau))
- Add Custom Domains methods [\#310](https://github.com/auth0/node-auth0/pull/310) ([stevezau](https://github.com/stevezau))
- Add send_completion_email and upsert params for importUsers [\#270](https://github.com/auth0/node-auth0/pull/270) ([Floppy](https://github.com/Floppy))

**Deprecated**

- Deprecate UsersManager.deleteAll and deleteAllUsers wrapper methods [\#309](https://github.com/auth0/node-auth0/pull/309) ([M-Zuber](https://github.com/M-Zuber))

## [v2.13.0](https://github.com/auth0/node-auth0/tree/v2.13.0) (2018-09-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.12.0...v2.13.0)

**Added**

- Add id_token validation (HS256 and RS256) [\#295](https://github.com/auth0/node-auth0/pull/295) ([luisrudge](https://github.com/luisrudge))

## [v2.12.0](https://github.com/auth0/node-auth0/tree/v2.12.0) (2018-08-09)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.11.0...v2.12.0)

**Added**

- Added authorizationCodeGrant method to OAuthAuthenticator [\#290](https://github.com/auth0/node-auth0/pull/290) ([cwurtz](https://github.com/cwurtz))
- Add Guardian Enrollments endpoints [\#278](https://github.com/auth0/node-auth0/pull/278) ([fmedinac](https://github.com/fmedinac))

## [v2.11.0](https://github.com/auth0/node-auth0/tree/v2.11.0) (2018-07-25)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.10.0...v2.11.0)

**Added**

- Added Pagination Docs for a Client Grants, Resouce Servers and Rules [\#282](https://github.com/auth0/node-auth0/pull/282) ([cocojoe](https://github.com/cocojoe))
- Added rules config methods [\#227](https://github.com/auth0/node-auth0/pull/227) ([dctoon](https://github.com/dctoon))

**Fixed**

- Get access token before importing users [\#267](https://github.com/auth0/node-auth0/pull/267) ([Floppy](https://github.com/Floppy))

## [v2.10.0](https://github.com/auth0/node-auth0/tree/v2.10.0) (2018-05-29)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.9.3...v2.10.0)

**Added**

- Adding pagination docs for clients/connections [\#268](https://github.com/auth0/node-auth0/pull/268) ([luisrudge](https://github.com/luisrudge))

**Fixed**

- Fix deleteUserMultifactor naming [\#259](https://github.com/auth0/node-auth0/pull/259) ([luisrudge](https://github.com/luisrudge))

## [v2.9.3](https://github.com/auth0/node-auth0/tree/v2.9.3) (2018-03-01)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.9.2...v2.9.3)

**Fixed**

- Add client secret to passwordGrant [\#217](https://github.com/auth0/node-auth0/pull/217) ([luisrudge](https://github.com/luisrudge))

## [v2.9.2](https://github.com/auth0/node-auth0/tree/v2.9.2) (2018-01-16)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.9.1...v2.9.2)

**Security**

- Update rest facade [\#232](https://github.com/auth0/node-auth0/pull/232) ([luisrudge](https://github.com/luisrudge))

## [v2.9.1](https://github.com/auth0/node-auth0/tree/v2.9.1) (2017-12-08)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.9.0...v2.9.1)

**Fixed**

- fixed missing data object error [\#224](https://github.com/auth0/node-auth0/pull/224) ([dctoon](https://github.com/dctoon))

## [v2.9.0](https://github.com/auth0/node-auth0/tree/v2.9.0) (2017-12-07)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.8.0...v2.9.0)

**Added**

- Added support for /users-by-email method. [\#218](https://github.com/auth0/node-auth0/pull/218) ([kopertop](https://github.com/kopertop))
- Add retry functionality for management api requests [\#215](https://github.com/auth0/node-auth0/pull/215) ([dctoon](https://github.com/dctoon))

## [v2.8.0](https://github.com/auth0/node-auth0/tree/v2.8.0) (2017-09-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.7.1...v2.8.0)

**Added**

- Added tokenProvider functionality [\#196](https://github.com/auth0/node-auth0/pull/196) ([dctoon](https://github.com/dctoon))

**Fixed**

- Fix wrapPropertyMethod mistake for updateClientGrant [\#202](https://github.com/auth0/node-auth0/pull/202) ([danedmunds](https://github.com/danedmunds))

## [v2.7.1](https://github.com/auth0/node-auth0/tree/v2.7.1) (2017-09-30)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.7.0...v2.7.1)

**Fixed**

- Fix auth/users.getInfo to return JSON (fixes #158) [\#192](https://github.com/auth0/node-auth0/pull/192) ([pilwon](https://github.com/pilwon))

**Security**

- Update request to address ReDoS vulnerability [\#206](https://github.com/auth0/node-auth0/pull/206) ([dancrumb](https://github.com/dancrumb))

## [v2.7.0](https://github.com/auth0/node-auth0/tree/v2.7.0) (2017-06-28)

[Full Changelog](https://github.com/auth0/node-auth0/compare/v2.6.0...v2.7.0)

**Added**

- Add password grant method [\#189](https://github.com/auth0/node-auth0/pull/189) ([hzalaz](https://github.com/hzalaz))
- Retrieve a user's Guardian enrollments [\#181](https://github.com/auth0/node-auth0/pull/181) ([joshuaali](https://github.com/joshuaali))
- Add get user logs [\#176](https://github.com/auth0/node-auth0/pull/176) ([amiram](https://github.com/amiram))

**Changed**

- Update packages and utilize error classes from rest-facade correctly (Fixes #154) [\#183](https://github.com/auth0/node-auth0/pull/183) ([charsleysa](https://github.com/charsleysa))

**Fixed**

- Fix impersonation to send AT in the params. [\#190](https://github.com/auth0/node-auth0/pull/190) ([hzalaz](https://github.com/hzalaz))
- Fixed minor typo in DatabaseAuthenticator module [\#184](https://github.com/auth0/node-auth0/pull/184) ([scostello-paanalytics](https://github.com/scostello-paanalytics))
- fix: avoid possible prototype override protection bypass [\#170](https://github.com/auth0/node-auth0/pull/170) ([AlmaasAre](https://github.com/AlmaasAre))
