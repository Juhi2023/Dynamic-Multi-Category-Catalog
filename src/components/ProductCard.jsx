import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { routes } from '../routes/route';

function ProductCard({product, accent}) {
    const navigate = useNavigate();
  
  const handleProductClick = () => {
    navigate(routes.PRODUCT_DETAILS_ENDPOINT(product.itemname));
  }

  return (
    <Card sx={{ 
      width: '100%', 
      transition: 'all 0.3s ease',
      position: 'relative',
      '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
        }}}>
      <Chip label={product.category} size="small" sx={{position: 'absolute', top: 8, left: 8, bgcolor: accent.main, color: 'white', fontWeight: 700}} />
      <CardMedia
        sx={{ height: 140 }}
        image={product.image}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="subtitle1" component="div">
          {product.itemname}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        {product.itemname} Lizards are a widespread group of squamate reptiles, with over 6,000 sep
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={handleProductClick}><ArrowBackIcon sx={{width:15, pr:1,}}  /> View Details</Button>
      </CardActions>
    </Card>
  )
}

export default ProductCard