// Run after Expo prebuild. Gradle reads all signing values from the build environment.
import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
let gradle = fs.readFileSync(gradlePath, 'utf8');

if (gradle.includes('signingConfigs.release')) {
  console.log('Release signing is already configured.');
  process.exit(0);
}

const debugSigning = `    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }`;

const releaseSigning = `    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH") ?: "upload-keystore.jks")
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }`;

const debugRelease = `        release {
            // Caution! In production, you need to generate your own keystore file.
            // see https://reactnative.dev/docs/signed-apk-android.
            signingConfig signingConfigs.debug`;
const signedRelease = `        release {
            signingConfig signingConfigs.release`;

if (!gradle.includes(debugSigning)) {
  console.error('Could not find the Expo debug signingConfigs block.');
  process.exit(1);
}
if (!gradle.includes(debugRelease)) {
  console.error('Could not find the Expo release buildType signing line.');
  process.exit(1);
}

gradle = gradle.replace(debugSigning, releaseSigning).replace(debugRelease, signedRelease);
fs.writeFileSync(gradlePath, gradle);
console.log('Release signing is configured from environment variables.');
