import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AVAILABLE_VARIANTS = [
  '50g bag',
  '100g bag', 
  '170g bag',
  '250g bag',
  '1 kg bag',
  'sampler'
];

export const VariantManager = ({ product, onSave, onCancel, submitting }) => {
  const [selectedVariants, setSelectedVariants] = useState([]);

  useEffect(() => {
    // Initialize with existing variants
    if (product?.variants) {
      setSelectedVariants(product.variants.map(v => ({
        name: v.name,
        price: v.price || 0,
        stock: v.stock || 0
      })));
    }
  }, [product]);

  const handleVariantToggle = (variantName, checked) => {
    if (checked) {
      setSelectedVariants(prev => [...prev, {
        name: variantName,
        price: product?.price || 0,
        stock: 0
      }]);
    } else {
      setSelectedVariants(prev => prev.filter(v => v.name !== variantName));
    }
  };

  const updateVariant = (variantName, field, value) => {
    setSelectedVariants(prev => prev.map(v => 
      v.name === variantName 
        ? { ...v, [field]: field === 'price' ? parseFloat(value) || 0 : parseInt(value) || 0 }
        : v
    ));
  };

  const handleSave = () => {
    onSave(selectedVariants);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Select Variants for {product?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {AVAILABLE_VARIANTS.map(variantName => {
              const isSelected = selectedVariants.some(v => v.name === variantName);
              const variant = selectedVariants.find(v => v.name === variantName);
              
              return (
                <div key={variantName} className="space-y-2 p-3 border rounded">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={variantName}
                      checked={isSelected}
                      onCheckedChange={(checked) => handleVariantToggle(variantName, checked)}
                    />
                    <Label htmlFor={variantName} className="font-medium">
                      {variantName}
                    </Label>
                  </div>
                  
                  {isSelected && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <Label className="text-xs mb-1">Price (€)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          value={variant?.price || ''}
                          onChange={(e) => updateVariant(variantName, 'price', e.target.value)}
                          placeholder="0.00"
                          className="h-8"
                        />
                      </div>
                      <div>
                        <Label className="text-xs mb-1">Stock</Label>
                        <Input
                          type="number"
                          min="0"
                          value={variant?.stock || ''}
                          onChange={(e) => updateVariant(variantName, 'stock', e.target.value)}
                          placeholder="0"
                          className="h-8"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={submitting}>
          {submitting ? 'Saving...' : 'Save Variants'}
        </Button>
      </div>
    </div>
  );
};