

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
} from 'react-native';

import Header from '../components/Header';
import Section from '../components/Section';

export default function HomeScreen({ navigation }: any) {
  console.log('🏠 HomeScreen loaded');

  const handleLogout = () => {
    console.log('🚪 Logout button pressed');
    console.log('🔁 Navigating back to Login screen');

    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <Header title="Dashboard" />

      {/* LOGOUT BUTTON */}
      <View style={styles.logoutContainer}>
        <Button
          title="Logout"
          onPress={() => {
            console.log('🟡 Logout button clicked');
            handleLogout();
          }}
        />
      </View>

      {/* BODY */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.content}
      >
        {console.log('📄 Rendering ScrollView body')}

        <Section title="Main Content">
          {console.log('📦 Main Section rendered')}
          <Text>👉 Put your core features here</Text>
        </Section>

        <Section title="Sub Section 1">
          {console.log('📦 Sub Section 1 rendered')}
          <Text>
            Suggestions:
            {"\n"}• Cards (rooms/products)
            {"\n"}• Stats
            {"\n"}• Overview
          </Text>
        </Section>

        <Section title="Sub Section 2">
          {console.log('📦 Sub Section 2 rendered')}
          <Text>
            Suggestions:
            {"\n"}• Notifications
            {"\n"}• History
            {"\n"}• Activity feed
          </Text>
        </Section>

      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },

  body: {
    flex: 1,
  },

  content: {
    padding: 15,
    paddingBottom: 30,
  },

  logoutContainer: {
    alignItems: 'flex-end',
    paddingRight: 15,
    paddingTop: 10,
  },
});