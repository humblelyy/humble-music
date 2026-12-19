HUMBLE MUSIC download configuration

Official Android release links are configured in src/main.js in the RELEASE object.
The current update manifest is public/update.json. Update its version, release date, APK URL, and changelog when publishing a new release.

The current manifest publishes an ARM64 APK only. The ARM32 download control remains disabled until a verified ARM32 package URL is added.

The website does not bundle APK files. Downloads open the official GitHub release asset directly.
