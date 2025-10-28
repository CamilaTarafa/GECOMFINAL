import React, { useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../auth/AuthContext';

type Product = { code: string; name: string; price: number; stock: number };

const SAMPLE_PRODUCTS: Product[] = [
  { code: 'PN1001', name: 'Pantalón Cargo', price: 2500, stock: 15 },
  { code: 'CM5002', name: 'Camisa Algodón', price: 1800, stock: 22 },
  { code: 'JS2003', name: 'Jean Slim', price: 3200, stock: 8 },
];

export default function VentasScreen() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [products] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState<Record<string, { product: Product; qty: number }>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p => `${p.code} ${p.name}`.toLowerCase().includes(q));
  }, [query, products]);

  function addToCart(p: Product) {
    setCart(prev => {
      const existing = prev[p.code];
      const qty = existing ? existing.qty + 1 : 1;
      return { ...prev, [p.code]: { product: p, qty } };
    });
  }

  function setQty(code: string, qty: number) {
    setCart(prev => {
      if (!prev[code]) return prev;
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[code];
        return copy;
      }
      return { ...prev, [code]: { ...prev[code], qty } };
    });
  }

  function remove(code: string) {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[code];
      return copy;
    });
  }

  const items = Object.values(cart);
  const total = items.reduce((s, it) => s + it.product.price * it.qty, 0);

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Módulo de Ventas</Text>
        <Text>Debes iniciar sesión para acceder.</Text>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.header}>Módulo de Ventas</Text>
      <Text style={styles.sub}>Gestión de ventas y facturación</Text>
      <View style={styles.row}>
        <View style={styles.left}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Buscar Productos</Text>
            <TextInput
              placeholder="Código o nombre del producto..."
              value={query}
              onChangeText={setQuery}
              style={styles.search}
            />

            <FlatList
              data={filtered}
              keyExtractor={p => p.code}
              style={{ marginTop: 12 }}
              renderItem={({ item }) => (
                <View style={styles.productItem}>
                  <View>
                    <Text style={styles.prodTitle}>{item.code} - {item.name}</Text>
                    <Text style={styles.prodMeta}>${item.price.toLocaleString()} - Stock: {item.stock}</Text>
                  </View>
                  <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item)}>
                    <Text style={{ color: '#fff', fontSize: 18 }}>+</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          </View>
        </View>

        <View style={styles.right}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Carrito de Compras</Text>
            <View style={styles.clientBox}>
              <Text style={{ color: '#666' }}>Cliente:</Text>
              <Text style={{ color: '#10b981' }}> Seleccionar</Text>
            </View>

            {items.length === 0 ? (
              <Text style={{ marginTop: 12 }}>Carrito vacío</Text>
            ) : (
              items.map(it => (
                <View key={it.product.code} style={styles.cartRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.prodTitle}>{it.product.code} - {it.product.name}</Text>
                    <Text style={styles.prodMeta}>${it.product.price.toLocaleString()}</Text>
                  </View>
                  <View style={styles.qtyWrap}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(it.product.code, it.qty - 1)}>
                      <Text>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{it.qty}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(it.product.code, it.qty + 1)}>
                      <Text>+</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.delBtn} onPress={() => remove(it.product.code)}>
                      <Text style={{ color: '#fff' }}>🗑</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}

            <View style={{ height: 1, backgroundColor: '#eee', marginVertical: 12 }} />
            <View style={styles.totalRow}>
              <Text style={{ fontSize: 16 }}>Total:</Text>
              <Text style={{ fontSize: 20, fontWeight: '700' }}>${total.toLocaleString()}</Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={() => Alert.alert('Venta procesada', `Total: $${total.toLocaleString()}`)}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Procesar Venta (Mostrador)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => Alert.alert('Presupuesto guardado')}>
              <Text>Guardar Presupuesto</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, backgroundColor: '#fafafa' },
  header: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  sub: { color: '#666', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 16 },
  left: { flex: 1 },
  right: { width: 420 },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, shadowColor: '#000', shadowOpacity: 0.03, elevation: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  search: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 8 },
  productItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderWidth: 1, borderColor: '#f0f0f0', borderRadius: 8, marginBottom: 10 },
  prodTitle: { fontWeight: '600' },
  prodMeta: { color: '#666' },
  addBtn: { backgroundColor: '#07bfa3', width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  clientBox: { backgroundColor: '#f7faf9', padding: 12, borderRadius: 8, marginBottom: 12 },
  cartRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  qtyWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { borderWidth: 1, borderColor: '#ddd', padding: 6, borderRadius: 4 },
  qtyText: { marginHorizontal: 8, minWidth: 24, textAlign: 'center' },
  delBtn: { backgroundColor: '#ff4d4f', padding: 8, borderRadius: 20, marginLeft: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  primaryBtn: { backgroundColor: '#10b981', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 8 },
  secondaryBtn: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, alignItems: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700' },
});
