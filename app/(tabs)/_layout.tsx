import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import React, { useEffect } from 'react';
import { Button } from 'react-native';
import { useAuth } from '../auth/AuthContext';

function InnerDrawer() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      // Defer navigation to the next tick to avoid "attempted to navigate before mounting"
      const t = setTimeout(() => {
        try {
          router.replace('/login' as any);
        } catch (e) {
          // ignore navigation errors during mount
        }
      }, 50);
      return () => clearTimeout(t);
    }
  }, [user]);

  const headerRight = () => {
    if (!user) return null;
    return <Button title="Logout" onPress={() => { signOut(); router.replace('/login' as any); }} />;
  };

  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: '#10b981',
        // light mint background for active item to match Figma
        drawerActiveBackgroundColor: '#e6fbf3',
        // label style
        drawerLabelStyle: { fontSize: 16, marginLeft: -8 },
        drawerStyle: { paddingTop: 8 },
        headerRight,
      }}
    >
      {/* Perfil del vendedor */}
      <Drawer.Screen
        name="vendedor"
        options={{
          title: 'Perfil del Vendedor',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Módulo de ventas */}
      <Drawer.Screen
        name="ventas"
        options={{
          title: 'Módulo de Ventas',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="cart-outline" color={color} size={size} />
          ),
        }}
      />
      {/* Arqueo de caja */}
      <Drawer.Screen
        name="arqueo"
        options={{
          title: 'Arqueo de Caja',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="cash-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Clientes */}
      <Drawer.Screen
        name="clientes"
        options={{
          title: 'Módulo de Clientes',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="people-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Stock / Insumos */}
      <Drawer.Screen
        name="stock"
        options={{
          title: 'Consulta de Stock',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="cube-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Pedidos de Insumos */}
      <Drawer.Screen
        name="pedidos"
        options={{
          title: 'Pedidos de Insumos',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="document-text-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Hide leftover ventas subroutes if files still exist */}
      <Drawer.Screen
        name="ventas/nueva"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="ventas/listado"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="ventas/pedidos"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />

      {/* Hide template/example routes if present */}
      <Drawer.Screen
        name="index"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="explore"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
      {/* Logout (simple screen that triggers sign out) */}
      <Drawer.Screen
        name="logout"
        options={{
          title: 'Logout',
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="log-out-outline" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  );
}

export default function RootLayout() {
  return <InnerDrawer />;
}
