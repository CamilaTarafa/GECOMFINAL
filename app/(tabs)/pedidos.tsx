import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../../constants/theme';

type Pedido = {
  id: string;
  producto: string;
  cantidad: string;
  proveedor: string;
  fechaPedido: string;
  fechaEsperada: string;
  estado: 'Pendiente' | 'Completado' | 'En Tránsito' | 'Demorado';
};

const MOCK_PEDIDOS: Pedido[] = [
  {
    id: '#001',
    producto: 'Camisetas Algodón - Talla M',
    cantidad: '20 unidades',
    proveedor: 'Textiles SA',
    fechaPedido: '2024-01-15',
    fechaEsperada: '2024-01-20',
    estado: 'Pendiente',
  },
  {
    id: '#002',
    producto: 'Pantalones Cargo - Varios talles',
    cantidad: '15 unidades',
    proveedor: 'Confecciones Del Sur',
    fechaPedido: '2024-01-10',
    fechaEsperada: '2024-01-18',
    estado: 'Completado',
  },
  {
    id: '#003',
    producto: 'Zapatillas Deportivas - Talla 40-42',
    cantidad: '10 unidades',
    proveedor: 'Calzados Premium',
    fechaPedido: '2024-01-12',
    fechaEsperada: '2024-01-22',
    estado: 'En Tránsito',
  },
  {
    id: '#004',
    producto: 'Buzos Canguro - Varios talles',
    cantidad: '25 unidades',
    proveedor: 'Textiles SA',
    fechaPedido: '2024-01-05',
    fechaEsperada: '2024-01-14',
    estado: 'Demorado',
  },
];

export default function PedidosInsumosScreen() {
  const total = MOCK_PEDIDOS.length;
  const pendientes = MOCK_PEDIDOS.filter((p) => p.estado === 'Pendiente').length;
  const completados = MOCK_PEDIDOS.filter((p) => p.estado === 'Completado').length;
  const demorados = MOCK_PEDIDOS.filter((p) => p.estado === 'Demorado').length;
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PEDIDOS;
    return MOCK_PEDIDOS.filter((p) => {
      return (
        p.id.toLowerCase().includes(q) ||
        p.producto.toLowerCase().includes(q) ||
        p.proveedor.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Pedidos de Insumos</Text>
          <Text style={styles.subtitle}>Gestión de pedidos y seguimiento de entregas</Text>
        </View>

        <TouchableOpacity style={styles.newButton} activeOpacity={0.8}>
          <Ionicons name="add" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.newButtonText}>Nuevo Pedido</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <View style={styles.kpiIcon}><Ionicons name="document-text-outline" size={20} color="#333" /></View>
          <Text style={styles.kpiLabel}>Total Pedidos</Text>
          <Text style={styles.kpiValue}>{total}</Text>
        </View>

        <View style={styles.kpiCard}>
          <View style={styles.kpiIcon}><Ionicons name="time-outline" size={20} color="#f6a623" /></View>
          <Text style={styles.kpiLabel}>Pendientes</Text>
          <Text style={styles.kpiValue}>{pendientes}</Text>
        </View>

        <View style={styles.kpiCard}>
          <View style={styles.kpiIcon}><Ionicons name="checkmark-circle-outline" size={20} color="#2ecc71" /></View>
          <Text style={styles.kpiLabel}>Completados</Text>
          <Text style={styles.kpiValue}>{completados}</Text>
        </View>

        <View style={styles.kpiCard}>
          <View style={styles.kpiIcon}><Ionicons name="alert-circle-outline" size={20} color="#e74c3c" /></View>
          <Text style={styles.kpiLabel}>Demorados</Text>
          <Text style={styles.kpiValue}>{demorados}</Text>
        </View>
      </View>

      <View style={styles.tableCard}>
        <Text style={styles.tableTitle}>Lista de Pedidos</Text>

        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={16} color="#9AA4A8" style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Buscar por ID, producto o proveedor"
              placeholderTextColor="#9AA4A8"
              value={query}
              onChangeText={setQuery}
              style={styles.searchInput}
              returnKeyType="search"
            />
            {query.length > 0 ? (
              <TouchableOpacity onPress={() => setQuery('')} style={styles.clearButton}>
                <Ionicons name="close-circle" size={18} color="#9AA4A8" />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <View style={styles.tableHeader}>
          <Text style={[styles.headerCell, styles.colId]}>ID</Text>
          <Text style={[styles.headerCell, styles.colProducto]}>Producto</Text>
          <Text style={[styles.headerCell, styles.colCantidad]}>Cantidad</Text>
          <Text style={[styles.headerCell, styles.colProveedor]}>Proveedor</Text>
          <Text style={[styles.headerCell, styles.colFecha]}>Fecha Pedido</Text>
          <Text style={[styles.headerCell, styles.colFecha]}>Fecha Esperada</Text>
          <Text style={[styles.headerCell, styles.colEstado]}>Estado</Text>
        </View>

        {filtered.map((p) => (
          <View key={p.id} style={styles.tableRow}>
            <Text style={[styles.cell, styles.colId, styles.rowId]}>{p.id}</Text>
            <Text style={[styles.cell, styles.colProducto, styles.productText]}>{p.producto}</Text>
            <Text style={[styles.cell, styles.colCantidad]}>{p.cantidad}</Text>
            <Text style={[styles.cell, styles.colProveedor]}>{p.proveedor}</Text>
            <Text style={[styles.cell, styles.colFecha]}>{p.fechaPedido}</Text>
            <Text style={[styles.cell, styles.colFecha]}>{p.fechaEsperada}</Text>
            <View style={[styles.viewCell, styles.colEstado, styles.badgeCell]}>
              <StatusBadge estado={p.estado} />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function StatusBadge({ estado }: { estado: Pedido['estado'] }) {
  const config = {
    Pendiente: { color: '#F6D06E', text: 'Pendiente', textColor: '#A36B00', icon: 'time-outline' },
    Completado: { color: '#DFF6E6', text: 'Completado', textColor: '#1B7A3A', icon: 'checkmark-circle-outline' },
    'En Tránsito': { color: '#E8F2FF', text: 'En Tránsito', textColor: '#2358A3', icon: 'boat-outline' },
    Demorado: { color: '#FFE6E6', text: 'Demorado', textColor: '#A32222', icon: 'alert-circle-outline' },
  } as const;

  const c = config[estado];
  return (
    <View style={[styles.badge, { backgroundColor: c.color }]}>
      <Ionicons name={c.icon as any} size={14} color={c.textColor} style={{ marginRight: 6 }} />
      <Text style={[styles.badgeText, { color: c.textColor }]}>{c.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.light.background },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.light.text },
  subtitle: { color: '#687076', marginTop: 4 },
  newButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#12B886', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  newButtonText: { color: '#fff', fontWeight: '600' },

  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  kpiCard: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  kpiIcon: { marginBottom: 6 },
  kpiLabel: { color: '#6b7280', fontSize: 12 },
  kpiValue: { fontSize: 18, fontWeight: '700', marginTop: 6 },

  tableCard: { marginTop: 8, backgroundColor: '#fff', borderRadius: 10, padding: 0, overflow: 'hidden' },
  tableTitle: { fontSize: 16, fontWeight: '600', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  tableHeader: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 16, backgroundColor: '#fbfcfd', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  tableRow: { flexDirection: 'row', paddingVertical: 18, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', alignItems: 'center' },

  cell: { fontSize: 13, color: Colors.light.text },
  viewCell: { justifyContent: 'center' },
  colId: { width: 60 },
  rowId: { fontWeight: '700' },
  colProducto: { flex: 2 },
  colCantidad: { width: 120 },
  colProveedor: { flex: 1.2 },
  colFecha: { width: 110 },
  colEstado: { width: 140, alignItems: 'flex-end', justifyContent: 'center' },

  badgeCell: { flexDirection: 'row' },
  headerCell: { fontSize: 13, color: '#6b7280', fontWeight: '700' },
  productText: { flexWrap: 'wrap', flexShrink: 1 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20 },
  badgeText: { fontSize: 13, fontWeight: '600' },
  searchRow: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fbfcfd', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  searchInput: { flex: 1, height: 36, color: Colors.light.text, fontSize: 13 },
  clearButton: { marginLeft: 8 },
});
