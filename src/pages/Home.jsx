import React, { useState } from 'react'
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import SearchBox from '../components/SearchBox';
import { AppBar, Box, Chip, Container, Grid, Toolbar, Typography } from '@mui/material';
import { categoriesAccent } from '../data/categories';
import { categories, productsList } from '../data/product_details';
import SearchIcon from '@mui/icons-material/Search';
import ProductCard from '../components/ProductCard';
import { Fade } from '@mui/material';

function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const filteredProducts = productsList.filter((p) => {
    let query = search.toLowerCase();
    const matchesSearch =
      !query ||
      p.itemname.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.itemprops.some(
        (prop) =>
          prop.label.toLowerCase().includes(query) ||
          prop.value.toLowerCase().includes(query)
      );
    const matchesCategory = !activeCategory || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const visibleCategories = categories.filter((cat) =>
    filteredProducts.some((p) => p.category === cat)
  );



  return (
    <div className="home-page">
      <AppBar position="sticky" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'grey.200' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, shrink: 0, justifyContent: 'space-between', width: '100%' }}>
            <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SpaceDashboardIcon sx={{ fontSize: 16, color: 'white' }} />
            </Box>
            <SearchBox value={search} onChange={setSearch} placeholder={"Search products..."} />
          </Box>
        </Toolbar>
      </AppBar>
      <Box sx={{ py: { xs: 6, sm: 10, color: 'white', }, backgroundColor: '#1D2C46' }}>
        <Container>
          <Typography sx={{ color: 'primary.light', mt: 4, textTransform: "uppercase", letterSpacing: 3, fontWeight: 600, fontSize: '0.8rem' }}>
            Multi-Category Catalog
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.25rem', sm: '3rem', lg: '3.75rem' },
              lineHeight: 1.15,
              mt: 1,
              mb: 2,
            }}
          >
            Explore the{' '}
            <Box component="span" sx={{ color: 'primary.light' }}>
              Best
            </Box>
            <br />
            Products
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400', maxWidth: 480, mb: 4, fontSize: '1.1rem' }}>
            Browse premium cars, bikes, phones, and computers — all specs in one place.
          </Typography>
          {categories.map((cat) => {
            const accent = categoriesAccent[cat];
            const isActive = activeCategory === cat;
            const Icon = accent.icon;
            return (
              <Chip
                key={cat}
                icon={<Icon fontSize="small" sx={{ color: `${isActive ? 'white' : accent.main} !important` }} />}
                label={cat}
                onClick={() => setActiveCategory(isActive ? null : cat)}
                sx={{
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  px: 1,
                  py: 1.5,
                  borderRadius: 28,
                  marginRight: 2,
                  marginBottom: 2,
                  ...(isActive
                    ? { bgcolor: accent.main, color: 'white', boxShadow: `0 4px 14px ${accent.main}40`, transform: 'scale(1.05)' }
                    : { bgcolor: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }),
                }}
              />
            );
          })}
        </Container>
      </Box>
      <Container>
        {
          filteredProducts.length === 0 ?
            <Box sx={{ textAlign: 'center', py: 12 }}>
              <SearchIcon sx={{ fontSize: 56, color: 'grey.300', mb: 2 }} />
              <Typography variant="h5" fontWeight={700} color="text.secondary">
                No results found
              </Typography>
              <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>
                Try adjusting your search or filter
              </Typography>
            </Box>
            :
            <>
              {
                visibleCategories.map((cat) => {
                  let accent = categoriesAccent[cat];
                  let Icon = accent.icon;

                  return (
                    <Box key={cat} sx={{ mb: 9 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, mt: 6 }}>
                        <Box sx={{ width: 4, height: 48, borderRadius: 2, bgcolor: accent.main }} />
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Icon fontSize="large" sx={{ color: accent.main, width: '20px' }} />
                            <Typography variant="h6" fontWeight={700} sx={{ color: accent.main, mx: 0 }}>
                              {cat}
                            </Typography>
                          </Box>
                          <Typography variant='subtitle2' fontWeight={600}>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam distinctio quas molest
                          </Typography>
                        </Box>

                      </Box>
                      <Box
                        sx={{
                          columnCount: {
                            xs: 1,
                            sm: 2,
                            md: 3,
                            lg: 4,
                          },
                          columnGap: '20px',
                          textAlign: 'left',
                        }}
                      >
                        {filteredProducts
                          .filter((p) => p.category === cat)
                          .map((p, index) => (
                            <Fade in={true} timeout={400 + index * 100} key={p.itemname+activeCategory + search}>
                              <Box
                                sx={{
                                  breakInside: 'avoid',
                                  mb: 2.5,
                                  display: 'inline-block',
                                }}
                              >
                                <ProductCard product={p} accent={accent} />
                              </Box>
                            </Fade>
                          ))}
                      </Box>
                    </Box>
                  )
                })
              }
            </>
        }
      </Container>
    </div>
  )
}

export default Home