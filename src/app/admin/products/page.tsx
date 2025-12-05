"use client";

import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Spinner,
  useToast,
  Flex,
  TableContainer,
  Stack,
  Text,
  Image as ChakraImage,
} from "@chakra-ui/react";
import { useCallback, useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "@/lib/api/products";
import Link from "next/link";
import NextImage from "next/image";

type Product = {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  images?: string[];
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const loadProducts = useCallback(async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch {
      toast({
        title: "Error al cargar productos",
        status: "error",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      toast({
        title: "Producto eliminado",
        status: "success",
        duration: 2000,
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch {
      toast({
        title: "Error al eliminar",
        status: "error",
        duration: 3000,
      });
    }
  };

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (loading) return <Spinner size="xl" />;

  return (
    <Box p={4}>
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "flex-start", md: "center" }}
        mb={6}
        gap={4}
      >
        <Heading fontSize="2xl">Gestión de Productos</Heading>
        <Button as={Link} href="/admin/products/new" colorScheme="teal">
          ➕ Crear Producto
        </Button>
      </Flex>

      {/* Tabla para pantallas medianas o grandes */}
      <TableContainer display={{ base: "none", md: "block" }}>
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Nombre</Th>
              <Th>Precio</Th>
              <Th>Cantidad</Th>
              <Th>Imagen</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {products.length === 0 ? (
              <Tr>
                <Td colSpan={5} textAlign="center" py={10}>
                  No hay productos disponibles.
                </Td>
              </Tr>
            ) : (
              products.map((product) => (
                <Tr key={product._id}>
                  <Td>{product.name}</Td>
                  <Td>${product.price}</Td>
                  <Td>{product.quantity}</Td>
                  <Td>
                    {product.images?.length ? (
                      <NextImage
                        src={product.images[0]}
                        alt={product.name}
                        width={60}
                        height={60}
                        style={{ borderRadius: "8px", objectFit: "cover" }}
                      />
                    ) : (
                      <Text>Sin imagen</Text>
                    )}
                  </Td>
                  <Td>
                    <Flex gap={2}>
                      <Button
                        as={Link}
                        href={`/admin/products/${product._id}/edit`}
                        size="sm"
                        colorScheme="yellow"
                      >
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        colorScheme="red"
                        onClick={() => {
                          if (confirm("¿Estás seguro de eliminar este producto?")) {
                            handleDelete(product._id);
                          }
                        }}
                      >
                        Eliminar
                      </Button>
                    </Flex>
                  </Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>
      </TableContainer>

      {/* Vista tipo tarjeta para móviles */}
      <Box display={{ base: "block", md: "none" }}>
        {products.length === 0 ? (
          <Text textAlign="center" mt={6}>
            No hay productos aún.
          </Text>
        ) : (
          <Stack spacing={4}>
            {products.map((product) => (
              <Box
                key={product._id}
                p={4}
                borderWidth="1px"
                borderRadius="md"
                boxShadow="sm"
              >
                <Heading size="md" mb={2}>
                  {product.name}
                </Heading>
                <Text>Precio: ${product.price}</Text>
                <Text>Cantidad: {product.quantity}</Text>
                {product.images?.length ? (
                  <ChakraImage
                    src={product.images[0]}
                    alt={product.name}
                    mt={2}
                    borderRadius="md"
                    objectFit="cover"
                    w="100%"
                    maxH="150px"
                  />
                ) : (
                  <Text mt={2}>Sin imagen</Text>
                )}
                <Flex mt={3} gap={2}>
                  <Button
                    size="sm"
                    colorScheme="yellow"
                    as={Link}
                    href={`/admin/products/${product._id}/edit`}
                    flex={1}
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="red"
                    onClick={() => {
                      if (confirm("¿Estás seguro de eliminar este producto?")) {
                        handleDelete(product._id);
                      }
                    }}
                    flex={1}
                  >
                    Eliminar
                  </Button>
                </Flex>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  );
}