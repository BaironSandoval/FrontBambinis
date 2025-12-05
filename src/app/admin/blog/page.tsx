"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Spinner,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useToast,
  TableContainer,
  Text,
  Stack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { deletePost, fetchBlogPosts } from "@/lib/api/blog";
import Link from "next/link";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";

type BlogPost = {
  _id: string;
  title: string;
  content: string;
  image: string;
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const handleDelete = async (id: string) => {
    try {
      await deletePost(id);
      setPosts(posts.filter((post) => post._id !== id));
      toast({ title: "Publicación eliminada", status: "info" });
    } catch {
      toast({ title: "Error al eliminar", status: "error" });
    }
  };

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchBlogPosts();
        setPosts(data);
      } catch {
        toast({
          title: "Error al cargar publicaciones",
          status: "error",
          duration: 3000,
        });
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [toast]);

  if (loading) return <Spinner size="xl" />;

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
          <Heading fontSize="2xl">Entradas del Blog</Heading>
          <Button as={Link} href="/admin/blog/new" colorScheme="teal">
            ➕ Crear Entrada
          </Button>
        </Flex>

        {/* Vista de tabla en pantallas medianas o grandes */}
        <TableContainer display={{ base: "none", md: "block" }}>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Imagen</Th>
                <Th>Título</Th>
                <Th>Contenido</Th>
                <Th>Acciones</Th>
              </Tr>
            </Thead>
            <Tbody>
              {posts.length === 0 ? (
                <Tr>
                  <Td colSpan={4} textAlign="center" py={10}>
                    No hay entradas aún.
                  </Td>
                </Tr>
              ) : (
                posts.map((post) => (
                  <Tr key={post._id}>
                    <Td>
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt={post.title}
                          boxSize="60px"
                          objectFit="cover"
                        />
                      ) : (
                        <Text>Sin imagen</Text>
                      )}
                    </Td>
                    <Td>{post.title}</Td>
                    <Td>{post.content.slice(0, 50)}...</Td>
                    <Td>
                      <Flex gap={2}>
                        <Button
                          size="sm"
                          colorScheme="blue"
                          as={Link}
                          href={`/admin/blog/${post._id}/edit`}
                        >
                          Editar
                        </Button>
                        <Button
                          size="sm"
                          colorScheme="red"
                          onClick={() => handleDelete(post._id)}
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

        {/* Vista tipo lista para móviles */}
        <Box display={{ base: "block", md: "none" }}>
          {posts.length === 0 ? (
            <Text textAlign="center" mt={6}>
              No hay entradas aún.
            </Text>
          ) : (
            <Stack spacing={4}>
              {posts.map((post) => (
                <Box
                  key={post._id}
                  p={4}
                  borderWidth="1px"
                  borderRadius="md"
                  boxShadow="sm"
                >
                  {post.image && (
                    <Image
                      src={post.image}
                      alt={post.title}
                      mb={3}
                      borderRadius="md"
                      objectFit="cover"
                      w="100%"
                      maxH="150px"
                    />
                  )}
                  <Heading size="md" mb={1}>
                    {post.title}
                  </Heading>
                  <Text fontSize="sm" noOfLines={3}>
                    {post.content}
                  </Text>
                  <Flex mt={3} gap={2}>
                    <Button
                      size="sm"
                      colorScheme="blue"
                      as={Link}
                      href={`/admin/blog/${post._id}/edit`}
                      flex={1}
                    >
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(post._id)}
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
      </AdminProtectedRoute>
    </Box>
  );
}
