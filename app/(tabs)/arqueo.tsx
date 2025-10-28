import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';

type Movimiento = {
  id: string;
  tipo: 'Ingreso' | 'Egreso' | 'Transferencia';
  descripcion: string;
  monto: number;
  hora: string; // simple hh:mm
};

const INITIAL_MOVIMIENTOS: Movimiento[] = [
  { id: 'Venta #001', tipo: 'Ingreso', descripcion: 'Venta mostrador', monto: 2500, hora: '10:30' },
  { id: 'Venta #002', tipo: 'Ingreso', descripcion: 'Venta online', monto: 1800, hora: '11:15' },
  { id: 'Compra insumos', tipo: 'Egreso', descripcion: 'Compra a proveedor', monto: 500, hora: '12:00' },
  { id: 'Venta #003', tipo: 'Ingreso', descripcion: 'Venta mayorista', monto: 3200, hora: '14:20' },
  { id: 'Transferencia #01', tipo: 'Transferencia', descripcion: 'A caja fuerte', monto: 1000, hora: '15:05' },
];

function fmtMoney(n: number) {
  // simple formatter with dot as thousands separator and no decimals to match screenshot
  return '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export default function ArqueoScreen() {
  const [movimientos, setMovimientos] = useState<Movimiento[]>(INITIAL_MOVIMIENTOS);
  const [tipo, setTipo] = useState<Movimiento['tipo']>('Ingreso');
  const [descripcion, setDescripcion] = useState('');
  const [montoText, setMontoText] = useState('0.00');

  const ingresos = useMemo(() => movimientos.filter(m => m.tipo === 'Ingreso').reduce((s, m) => s + m.monto, 0), [movimientos]);
  const egresos = useMemo(() => movimientos.filter(m => m.tipo === 'Egreso').reduce((s, m) => s + m.monto, 0), [movimientos]);
  const transferencias = useMemo(() => movimientos.filter(m => m.tipo === 'Transferencia').reduce((s, m) => s + m.monto, 0), [movimientos]);
  const montoActual = useMemo(() => 1250 + ingresos - egresos - transferencias, [ingresos, egresos, transferencias]);

  function addMovimiento() {
    const value = Number(montoText.replace(/,/g, '.')) || 0;
    if (!descripcion.trim() || value === 0) return;
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    const nuevo: Movimiento = { id: `${tipo} ${movimientos.length + 1}`, tipo, descripcion, monto: value, hora: h };
    setMovimientos(prev => [nuevo, ...prev]);
    setDescripcion('');
    setMontoText('0.00');
  }

  function iniciarArqueo() {
    // placeholder action — in a real app this would persist and close the shift
    alert('Arqueo iniciado. Totales:\n' +
      `Monto Actual: ${fmtMoney(montoActual)}\nIngresos: ${fmtMoney(ingresos)}\nEgresos: ${fmtMoney(egresos)}`);
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Arqueo de Caja</Text>
      <Text style={styles.subtitle}>Control detallado de movimientos de caja</Text>

      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <View style={[styles.kpiIcon, { backgroundColor: '#12B886' }]}>
            <Ionicons name="cash" size={20} color="#fff" />
          </View>
          <View style={styles.kpiContent}>
            <Text style={styles.kpiLabel}>Monto Actual</Text>
            <Text style={styles.kpiValue}>{fmtMoney(montoActual)}</Text>
            <Text style={styles.kpiSmall}>En caja</Text>
          </View>
        </View>

        <View style={styles.kpiCard}>
          <View style={[styles.kpiIcon, { backgroundColor: '#10B981' }]}>
            <Ionicons name="trending-up" size={20} color="#fff" />
          </View>
          <View style={styles.kpiContent}>
            <Text style={styles.kpiLabel}>Ingresos</Text>
            <Text style={[styles.kpiValue, { color: '#10B981' }]}>{fmtMoney(ingresos)}</Text>
            <Text style={styles.kpiSmall}>Total del día</Text>
          </View>
        </View>

        <View style={styles.kpiCard}>
          <View style={[styles.kpiIcon, { backgroundColor: '#FF4D4F' }]}>
            <Ionicons name="cash-outline" size={20} color="#fff" />
          </View>
          <View style={styles.kpiContent}>
            <Text style={styles.kpiLabel}>Egresos</Text>
            <Text style={[styles.kpiValue, { color: '#E53935' }]}>{fmtMoney(egresos)}</Text>
            <Text style={styles.kpiSmall}>Total del día</Text>
          </View>
        </View>

        <View style={styles.kpiCard}>
          <View style={[styles.kpiIcon, { backgroundColor: '#8A2BE2' }]}>
            <Ionicons name="swap-vertical" size={20} color="#fff" />
          </View>
          <View style={styles.kpiContent}>
            <Text style={styles.kpiLabel}>Transferencias</Text>
            <Text style={[styles.kpiValue, { color: '#8A2BE2' }]}>{fmtMoney(transferencias)}</Text>
            <Text style={styles.kpiSmall}>A caja fuerte</Text>
          </View>
        </View>
      </View>

      <View style={styles.columns}>
        <View style={styles.leftCol}>
          <View style={styles.formCard}>
            <Text style={styles.cardTitle}><Ionicons name="calculator-outline" size={16} />  Registrar Movimiento</Text>

            <Text style={styles.inputLabel}>Tipo de Movimiento</Text>
            <View style={styles.selectRow}>
              <TouchableOpacity style={[styles.selectOption, tipo === 'Ingreso' && styles.selectActive]} onPress={() => setTipo('Ingreso')}>
                <Text style={tipo === 'Ingreso' ? styles.selectTextActive : styles.selectText}>Ingreso</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.selectOption, tipo === 'Egreso' && styles.selectActive]} onPress={() => setTipo('Egreso')}>
                <Text style={tipo === 'Egreso' ? styles.selectTextActive : styles.selectText}>Egreso</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.selectOption, tipo === 'Transferencia' && styles.selectActive]} onPress={() => setTipo('Transferencia')}>
                <Text style={tipo === 'Transferencia' ? styles.selectTextActive : styles.selectText}>Transferencia</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Descripción</Text>
            <TextInput value={descripcion} onChangeText={setDescripcion} placeholder="Descripción del movimiento" placeholderTextColor="#9AA4A8" style={styles.input} />

            <Text style={styles.inputLabel}>Monto</Text>
            <TextInput value={montoText} onChangeText={setMontoText} keyboardType="numeric" placeholder="0.00" placeholderTextColor="#9AA4A8" style={styles.input} />

            <TouchableOpacity style={styles.primaryButton} onPress={addMovimiento}>
              <Text style={styles.primaryButtonText}>Registrar Movimiento</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.rightCol}>
          <View style={styles.listCard}>
            <Text style={styles.cardTitle}><Ionicons name="document-text-outline" size={16} />  Movimientos del Día</Text>

            <View style={styles.movementsList}>
              {movimientos.map((m) => (
                <View key={m.id + m.hora} style={styles.movementRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.movementTitle}>{m.id}</Text>
                    <Text style={styles.movementTime}>{m.hora}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.movementAmount, m.tipo === 'Egreso' ? { color: '#E53935' } : { color: '#10B981' }]}>{m.tipo === 'Egreso' ? `-${fmtMoney(m.monto)}` : `+${fmtMoney(m.monto)}`}</Text>
                    <View style={[styles.movementBadge, m.tipo === 'Egreso' ? styles.badgeEgreso : styles.badgeIngreso]}>
                      <Text style={styles.movementBadgeText}>{m.tipo}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={iniciarArqueo}>
              <Text style={styles.primaryButtonText}>Iniciar Arqueo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.light.background },
  title: { fontSize: 22, fontWeight: '700', color: Colors.light.text },
  subtitle: { color: '#687076', marginBottom: 14 },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 18 },
  kpiCard: { flexBasis: '48%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 16, marginBottom: 12, elevation: 2 },
  kpiIcon: { width: 44, height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  kpiContent: { flex: 1 },
  kpiLabel: { color: '#374151', fontSize: 14 },
  kpiValue: { fontSize: 20, fontWeight: '700', marginTop: 8 },
  kpiSmall: { color: '#9AA4A8', marginTop: 6 },

  columns: { flexDirection: 'row', gap: 16 },
  leftCol: { flex: 1, paddingRight: 8 },
  rightCol: { flex: 1, paddingLeft: 8 },

  formCard: { backgroundColor: '#fff', borderRadius: 10, padding: 16, minHeight: 360, elevation: 2 },
  listCard: { backgroundColor: '#fff', borderRadius: 10, padding: 16, minHeight: 360, elevation: 2, justifyContent: 'space-between' },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#111827' },

  inputLabel: { color: '#374151', marginBottom: 6 },
  input: { backgroundColor: '#fbfcfd', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginBottom: 12, color: Colors.light.text },

  selectRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  selectOption: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: '#eef2f6' },
  selectActive: { backgroundColor: '#12B886' },
  selectText: { color: Colors.light.text },
  selectTextActive: { color: '#fff', fontWeight: '700' },

  primaryButton: { backgroundColor: '#12B886', paddingVertical: 12, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  primaryButtonText: { color: '#fff', fontWeight: '700' },

  movementsList: { maxHeight: 300 },
  movementRow: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1, borderColor: '#f1f5f9', backgroundColor: '#fff', marginBottom: 10, alignItems: 'center' },
  movementTitle: { fontSize: 15, fontWeight: '600' },
  movementTime: { color: '#9AA4A8', marginTop: 4 },
  movementAmount: { fontSize: 16, fontWeight: '700' },
  movementBadge: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  movementBadgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  badgeIngreso: { backgroundColor: '#10B981' },
  badgeEgreso: { backgroundColor: '#E53935' },
});
