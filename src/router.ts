import { Router } from 'express';
import { createProduct, deleteProduct, getProducts, getProductsbyId, updateAvailability, updateProductById } from './handlers/product';
import { body, param } from 'express-validator';
import { handleInputErrors } from './middleware';
const router = Router();

router.get('/',getProducts)

router.get(
  '/:id',
  param('id').isInt().withMessage('Id no valido'),
  handleInputErrors,
  getProductsbyId
)
router.post('/',
    
     body('name')
        .notEmpty().withMessage('El nombre del producto es requerido'),
    body('price')
    .isNumeric().withMessage('Valor no valido')
    .notEmpty().withMessage('El precio del producto es requerido')
    .custom(value => value > 0 ).withMessage('Precio no valido menor a 0'),
    handleInputErrors
    
    ,createProduct)

router.put(
  '/:id',
  param('id').isInt().withMessage('Id no valido'),

  body('name')
    .notEmpty().withMessage('El nombre del producto es requerido'),

  body('price')
    .isNumeric().withMessage('Valor no valido')
    .custom(value => value > 0)
    .withMessage('Precio no valido menor o igual a 0'),
  body('availability')
    .isBoolean().withMessage('Valor no valido'),
  handleInputErrors,
  updateProductById
);

router.patch('/:id', 
    param('id').isInt().withMessage('Id no valido'), 
    handleInputErrors, updateAvailability)

router.delete('/:id', 
    param('id').isInt().withMessage('Id no valido'), 
    handleInputErrors, deleteProduct)

export default router;