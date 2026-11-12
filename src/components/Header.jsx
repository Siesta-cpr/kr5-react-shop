import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

function Header() {
  const { pathname } = useLocation();

  const getButtonVariant = (path, end = false) => {
    const isActive = end ? pathname === path : pathname.startsWith(path);
    return isActive ? 'contained' : 'text';
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            React Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React
          </Typography>
        </Box>

        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          variant={getButtonVariant('/', true)}
        >
          Главная
        </Button>

        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          variant={getButtonVariant('/catalog')}
        >
          Каталог
        </Button>

        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          variant={getButtonVariant('/order')}
        >
          Заявка
        </Button>

        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          variant={getButtonVariant('/cart')}
          startIcon={
            <Badge badgeContent={0} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
