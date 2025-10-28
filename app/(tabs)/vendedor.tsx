import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import StatCard from '../../components/StatCard';
import { ThemedText } from '../../components/ui/themed-text';
import { ThemedView } from '../../components/ui/themed-view';

export default function VendedorScreen() {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>Perfil del Vendedor</ThemedText>

        <View style={styles.card}>
          <Text><Text style={styles.bold}>Nombre Completo:</Text> Juan Pérez</Text>
          <Text><Text style={styles.bold}>Teléfono:</Text> +54 11 1234-5678</Text>
          <Text><Text style={styles.bold}>ID Vendedor:</Text> V001</Text>
          <Text><Text style={styles.bold}>Email:</Text> juan.perez@gecom.com</Text>
          <Text><Text style={styles.bold}>Turno:</Text> Mañana</Text>
          <Text><Text style={styles.bold}>Comisión:</Text> 5%</Text>
        </View>

        <ThemedText type="subtitle" style={styles.subtitle}>Estadísticas del Mes</ThemedText>

        <View style={styles.statsRow}>
          <StatCard title="Ventas Realizadas" value={47} backgroundColor="#ecfdf5" />
          <StatCard title="Total Vendido" value="$125.680" backgroundColor="#eff6ff" />
          <StatCard title="Comisión Ganada" value="$6.284" backgroundColor="#ecfdf5" />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontWeight: '700',
    fontSize: 24,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 3,
    marginBottom: 18,
  },
  bold: {
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
