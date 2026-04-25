import {
  Container,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Breadcrumbs,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Link,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { categoriesAccent } from '../data/categories';
import { useNavigate, useParams } from 'react-router-dom';
import { productsList } from '../data/product_details';

export default function ProductDetails({  }) {
  const navigate = useNavigate();
  const {id} = useParams();
  const product = productsList.find(p => p.itemname === id) || productsList[0];
  const accent = categoriesAccent[product.category] ?? categoriesAccent['Cars'];
  const Icon = categoriesAccent[product.category].icon

  const onBack = () => navigate(-1);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* ── App Bar ── */}
      <AppBar position="sticky" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'grey.200' }}>
        <Toolbar sx={{ gap: 2 }}>
          <IconButton onClick={onBack}>
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ width: 1, height: 20, bgcolor: 'grey.200' }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 24, borderRadius: 0.75, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SpaceDashboardIcon sx={{ fontSize: 16, color: 'white' }} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Breadcrumbs
          separator={<NavigateNextIcon sx={{ fontSize: 16 }} />}
          sx={{ mb: 3 }}
        >
          <Link
            underline="hover"
            onClick={onBack}
            sx={{ cursor: 'pointer', fontSize: '0.85rem', color: 'text.secondary' }}
          >
            Home
          </Link>
          <Typography variant="body2" fontWeight={600} color="text.primary" noWrap>
            {product.itemname}
          </Typography>
        </Breadcrumbs>

        {/* ── Main Content ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.7fr 1.3fr' }, gap: 5 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 1,
                overflow: 'hidden',
                position: 'relative',
                aspectRatio: '4/3',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.itemname}
                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <Chip
                icon={<Icon />}
                label={product.category}
                size="small"
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  fontWeight: 700,
                  bgcolor: accent.light,
                  color: accent.dark,
                }}
              />
            </Paper>

            {/* Category info card */}
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 1,
                border: '1px solid',
                borderColor: 'grey.100',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio placeat nihil, delectus quae at cupiditate.
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio placeat nihil, delectus quae at cupiditate.
              </Typography>
            </Paper>
          </Box>

          {/* ── Details Panel ── */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.75rem', sm: '2.25rem' },
                  lineHeight: 1.2,
                  color: 'text.primary',
                }}
              >
                {product.itemname}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
                <Box sx={{ width: 48, height: 4, borderRadius: 1, bgcolor: accent.main }} />
                <Typography variant="caption" color="text.disabled">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, quos!
                </Typography>
              </Box>
            </Box>

            {/* Specs table */}
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ borderRadius: 1, border: '1px solid', borderColor: 'grey.100', overflow: 'hidden' }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 3, py: 2, borderBottom: '1px solid', borderColor: 'grey.100' , bgcolor: 'grey.200'  }}>
                <Box sx={{ width: 4, height: 16, borderRadius: 1, bgcolor: accent.main }} />
                <Typography variant="subtitle1" fontWeight={700} color="text.primary" >
                  Specifications
                </Typography>
              </Box>
              <Table size="small">
                <TableBody>
                  {product.itemprops.map((prop, i) => (
                    <TableRow
                      key={prop.label}
                      sx={{
                        bgcolor: i % 2 === 0 ? 'background.paper' : accent.rowAlt,
                        '&:hover': { bgcolor: `${accent.main}08` },
                        transition: 'background-color 0.15s',
                      }}
                    >
                      <TableCell
                        sx={{
                          width: '40%',
                          fontWeight: 500,
                          fontSize: '0.85rem',
                          color: 'text.secondary',
                          border: 'none',
                          py: 1.5,
                        }}
                      >
                        {prop.label}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          color: 'text.primary',
                          textAlign: 'right',
                          border: 'none',
                          py: 1.5,
                        }}
                      >
                        {prop.value}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
