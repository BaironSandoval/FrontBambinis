"use client";

import {
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import Link from "next/link";
import { useState } from "react";

type Product = {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  category?: string;
  image?: string;
  images?: string[];
};

export default function ProductDetailClient({ product }: { product: Product }) {
  const allImages = product?.images?.length
    ? product.images
    : [product?.image || ""];
  const [selectedImage, setSelectedImage] = useState<string>(allImages[0]);

  const whatsappMessage = `Hola, estoy interesada(o) en el producto: *${product?.name}*. ¿Está disponible aún?`;
  const whatsappUrl = `https://wa.me/573126127202?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <Box p={8} maxW="800px" mx="auto">
      <Button as={Link} href="/shop" colorScheme="gray" mb={4}>
        ← Volver
      </Button>

      {!product ? (
        <Spinner size="xl" mt={10} />
      ) : (
        <VStack spacing={6} align="stretch">
          {/* Imagen principal */}
          {selectedImage && (
            <Image
              src={selectedImage}
              alt={product.name}
              borderRadius="md"
              objectFit="contain"
              w="100%"
              maxH="400px"
            />
          )}

          {/* Miniaturas */}
          {allImages.length > 1 && (
            <HStack spacing={3}>
              {allImages.map((img, idx) => (
                <Image
                  key={idx}
                  src={img}
                  alt={`Miniatura ${idx}`}
                  boxSize="70px"
                  objectFit="cover"
                  borderRadius="md"
                  border={
                    img === selectedImage ? "2px solid teal" : "1px solid #ccc"
                  }
                  cursor="pointer"
                  onClick={() => setSelectedImage(img)}
                  transition="all 0.2s"
                  _hover={{ opacity: 0.8 }}
                />
              ))}
            </HStack>
          )}

          {/* Información del producto */}
          <Heading size="lg">{product.name}</Heading>
          <Text fontSize="xl" color="green.500">
            ${product.price.toFixed(2)}
          </Text>
          <Text fontWeight="medium">
            Disponible: {product.quantity} unidades
          </Text>

          {product.description && (
            <Text fontSize="md" mt={4}>
              {product.description}
            </Text>
          )}
          {product.category && (
            <Text fontSize="sm" color="gray.500">
              Categoría: {product.category}
            </Text>
          )}

          {/* Botón de WhatsApp */}
          <Button
            as="a"
            href={whatsappUrl}
            target="_blank"
            colorScheme="green"
            size="lg"
          >
            Comprar por WhatsApp
          </Button>
        </VStack>
      )}
    </Box>
  );
}
