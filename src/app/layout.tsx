"use client";

import type { ReactNode } from "react";
import {
  ChakraProvider,
  Box,
  Flex,
  Link,
  IconButton,
  VStack,
  Drawer,
  DrawerBody,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import NextLink from "next/link";
import { Providers } from "./providers";
import { AuthProvider } from "@/contexts/auth-context";
import theme from "@/theme";

export default function RootLayout({ children }: { children: ReactNode }) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/about", label: "Quiénes Somos" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contáctanos" },
    { href: "/shop", label: "Tienda" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <html lang="es">
      <body suppressHydrationWarning={true}>
        <Providers>
          <ChakraProvider theme={theme}>
            <AuthProvider>
              {/* Header */}
              <Box as="header" bg="teal.500" color="white" px={6} py={4}>
                <Flex justify="space-between" align="center">
                  <Box fontWeight="bold">Adoremos</Box>

                  {/* Botón menú hamburguesa solo en móviles */}
                  <IconButton
                    aria-label="Abrir menú"
                    icon={<HamburgerIcon />}
                    variant="ghost"
                    display={{ base: "block", md: "none" }}
                    onClick={onOpen}
                  />

                  {/* Menú en pantallas grandes */}
                  <Flex gap={6} display={{ base: "none", md: "flex" }}>
                    {links.map((link) => (
                      <Link
                        key={link.href}
                        as={NextLink}
                        href={link.href}
                        _hover={{ textDecoration: "underline" }}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </Flex>
                </Flex>

                {/* Drawer para menú móvil */}
                <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
                  <DrawerOverlay />
                  <DrawerContent bg="white">
                    <DrawerCloseButton />
                    <DrawerBody mt={10}>
                      <VStack spacing={5} align="start">
                        {links.map((link) => (
                          <Link
                            key={link.href}
                            as={NextLink}
                            href={link.href}
                            onClick={onClose}
                            fontWeight="medium"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </VStack>
                    </DrawerBody>
                  </DrawerContent>
                </Drawer>
              </Box>

              {/* Main Content */}
              <Box as="main" p={6}>
                {children}
              </Box>

              {/* Footer */}
              <Box as="footer" bg="gray.100" p={4} textAlign="center">
                © {new Date().getFullYear()} Adoremos. Todos los derechos reservados.
              </Box>
            </AuthProvider>
          </ChakraProvider>
        </Providers>
      </body>
    </html>
  );
}
