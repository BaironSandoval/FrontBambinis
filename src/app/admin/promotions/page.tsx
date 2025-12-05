"use client";

import {
  Box,
  Heading,
  Image,
  Text,
  Flex,
  Button,
  useToast,
  SimpleGrid,
} from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { getPromotions, deletePromotion } from "@/lib/api/promotions";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";

type Promotion = {
  _id: string;
  title: string;
  image: string;
};

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const toast = useToast();

  const loadPromotions = useCallback(async () => {
    try {
      const data = await getPromotions();
      setPromotions(data);
    } catch {
      toast({ title: "Error al cargar promociones", status: "error" });
    }
  }, [toast]);

  useEffect(() => {
    loadPromotions();
  }, [loadPromotions]);

  const handleDelete = async (id: string) => {
    try {
      await deletePromotion(id);
      setPromotions(promotions.filter((p) => p._id !== id));
      toast({ title: "Promoción eliminada", status: "success" });
    } catch {
      toast({ title: "Error al eliminar", status: "error" });
    }
  };

  return (
    <Box p={4}>
      <AdminProtectedRoute>
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          mb={6}
          gap={4}
        >
          <Heading fontSize="2xl">Promociones</Heading>
          <Button as={Link} href="/admin/promotions/new" colorScheme="teal">
            ➕ Nueva promoción
          </Button>
        </Flex>

        {/* Vista tipo grid responsivo */}
        {promotions.length === 0 ? (
          <Text textAlign="center">No hay promociones aún.</Text>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
            {promotions.map((promo) => (
              <Box
                key={promo._id}
                p={4}
                borderWidth="1px"
                borderRadius="md"
                boxShadow="sm"
              >
                <Text fontWeight="bold" mb={2}>
                  {promo.title}
                </Text>
                <Image
                  src={promo.image}
                  alt={promo.title}
                  borderRadius="md"
                  w="100%"
                  h="auto"
                  maxH="180px"
                  objectFit="cover"
                />
                <Flex mt={3} gap={2}>
                  <Button
                    as={Link}
                    href={`/admin/promotions/${promo._id}/edit`}
                    size="sm"
                    colorScheme="blue"
                    flex={1}
                  >
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="red"
                    onClick={() => handleDelete(promo._id)}
                    flex={1}
                  >
                    Eliminar
                  </Button>
                </Flex>
              </Box>
            ))}
          </SimpleGrid>
        )}
      </AdminProtectedRoute>
    </Box>
  );
}
