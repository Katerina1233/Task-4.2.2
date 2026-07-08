import { useEffect } from 'react';
import { AppShell, Container, Loader, SimpleGrid } from '@mantine/core';
import './App.css';

import { useAppDispatch, useAppSelector } from './app/hooks';
import { fetchVegetables } from './features/vegetables/vegetablesSlice';

import { HeaderBar } from './components/HeaderBar';
import { ProductCard } from './components/ProductCard';
import { CartPopup } from './components/CartPopup';

function App() {
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.vegetables.items);
  const loading = useAppSelector((state) => state.vegetables.loading);

  useEffect(() => {
    dispatch(fetchVegetables());
  }, [dispatch]);

	console.log('App rendered');

  return (
    <AppShell
      header={{ height: 64 }}
      padding="md"
      withBorder={false}
      styles={{
        header: {
          position: 'sticky',
          top: 0,
          zIndex: 100,
        },
        main: {
          backgroundColor: '#F3F5FA',
        },
      }}
    >
      <AppShell.Header>
        <HeaderBar />
      </AppShell.Header>

      <AppShell.Main>
        <Container size="lg" py="md">
          {loading ? (
            <Loader data-testid="products-loader" />
          ) : (
            <>
              <div className="catalog-title">Catalog</div>

              <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </SimpleGrid>
            </>
          )}
        </Container>
      </AppShell.Main>

      <CartPopup />
    </AppShell>
  );
}

export default App;
