"use client";

import { ReactNode } from "react";
import {
  Box,
  VStack,
  Button,
  Text,
  Icon,
  IconButton,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerBody,
  Show,
  Hide,
} from "@chakra-ui/react";
import {
  FaTachometerAlt,
  FaBox,
  FaBlog,
  FaBullhorn,
  FaSignOutAlt,
} from "react-icons/fa";
import { ChevronRightIcon } from "@chakra-ui/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { IconType } from "react-icons";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  // Sidebar fijo para pantallas grandes
  const SidebarContent = () => (
    <VStack align="stretch" spacing={3} p={4}>
      <Text fontWeight="bold" fontSize="lg" mb={4}>
        🛠️ Admin Panel
      </Text>

      <NavItem href="/admin/dashboard" icon={FaTachometerAlt}>
        Dashboard
      </NavItem>
      <NavItem href="/admin/products" icon={FaBox}>
        Productos
      </NavItem>
      <NavItem href="/admin/blog" icon={FaBlog}>
        Blog
      </NavItem>
      <NavItem href="/admin/promotions" icon={FaBullhorn}>
        Promociones
      </NavItem>

      <Button
        leftIcon={<FaSignOutAlt />}
        colorScheme="red"
        variant="ghost"
        mt={4}
        onClick={handleLogout}
      >
        Cerrar sesión
      </Button>
    </VStack>
  );

  // Sidebar móvil (drawer) con cierre automático
  const SidebarContentWithClose = () => (
    <VStack align="stretch" spacing={3} p={4}>
      <Text fontWeight="bold" fontSize="lg" mb={4}>
        🛠️ Admin Panel
      </Text>

      <NavItem href="/admin/dashboard" icon={FaTachometerAlt} onClick={onClose}>
        Dashboard
      </NavItem>
      <NavItem href="/admin/products" icon={FaBox} onClick={onClose}>
        Productos
      </NavItem>
      <NavItem href="/admin/blog" icon={FaBlog} onClick={onClose}>
        Blog
      </NavItem>
      <NavItem href="/admin/promotions" icon={FaBullhorn} onClick={onClose}>
        Promociones
      </NavItem>

      <Button
        leftIcon={<FaSignOutAlt />}
        colorScheme="red"
        variant="ghost"
        mt={4}
        onClick={() => {
          onClose();
          handleLogout();
        }}
      >
        Cerrar sesión
      </Button>
    </VStack>
  );

  return (
    <Box display="flex" minH="100vh" bg="gray.50">
      {/* Sidebar fijo en escritorio */}
      <Show above="md">
        {isAuthenticated && (
          <Box as="aside" width="250px" bg="gray.100" boxShadow="md">
            {SidebarContent()}
          </Box>
        )}
      </Show>

      {/* Botón hamburguesa en móviles */}
      <Hide above="md">
        <Box position="fixed" top="5rem" left="1rem" zIndex="overlay">
          <IconButton
            icon={<ChevronRightIcon />}
            aria-label="Abrir panel"
            onClick={onOpen}
            variant="solid"
            colorScheme="teal"
            borderRadius="full"
            size="md"
            boxShadow="md"
          />
        </Box>
      </Hide>

      {/* Drawer en móviles */}
      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody>{SidebarContentWithClose()}</DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Contenido principal */}
      <Box flex="1" p={4} mt={{ base: 12, md: 0 }}>
        {children}
      </Box>
    </Box>
  );
}

// Componente NavItem reutilizable
function NavItem({
  href,
  icon,
  children,
  onClick,
}: {
  href: string;
  icon: IconType;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Button
      as={Link}
      href={href}
      leftIcon={<Icon as={icon} />}
      justifyContent="start"
      variant="ghost"
      colorScheme="gray"
      w="100%"
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
