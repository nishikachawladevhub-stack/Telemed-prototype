import React from 'react';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from '../app.json';

// AppRegistry is the JS entry point for all React Native apps.
// The `registerComponent` method registers a component as the root of the app.
AppRegistry.registerComponent(appName, () => App);