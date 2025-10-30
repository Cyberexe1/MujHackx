#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Mesh Chat Build Script\n');

// Check if EAS CLI is installed
try {
  execSync('eas --version', { stdio: 'ignore' });
  console.log('✅ EAS CLI is installed');
} catch (error) {
  console.log('❌ EAS CLI not found. Installing...');
  execSync('npm install -g @expo/eas-cli', { stdio: 'inherit' });
}

// Check if user is logged in
try {
  execSync('eas whoami', { stdio: 'ignore' });
  console.log('✅ Logged in to Expo');
} catch (error) {
  console.log('❌ Not logged in to Expo. Please run: eas login');
  process.exit(1);
}

// Get build type from command line arguments
const buildType = process.argv[2] || 'preview';
const platform = process.argv[3] || 'android';

console.log(`\n🔨 Building for ${platform} (${buildType} profile)...\n`);

try {
  // Configure project if needed
  if (!fs.existsSync('eas.json')) {
    console.log('📋 Configuring EAS build...');
    execSync('eas build:configure', { stdio: 'inherit' });
  }

  // Start the build
  const buildCommand = `eas build --platform ${platform} --profile ${buildType}`;
  console.log(`Running: ${buildCommand}\n`);
  
  execSync(buildCommand, { stdio: 'inherit' });
  
  console.log('\n✅ Build completed successfully!');
  console.log('\n📱 Next steps:');
  console.log('1. Download the build from the Expo dashboard');
  console.log('2. Install on multiple devices');
  console.log('3. Test mesh functionality between devices');
  console.log('4. Check the README-BUILD.md for testing guidelines');
  
} catch (error) {
  console.error('\n❌ Build failed:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('1. Check your internet connection');
  console.log('2. Verify Expo account has build credits');
  console.log('3. Run "expo doctor" to check setup');
  console.log('4. Check the build logs for specific errors');
  process.exit(1);
}