import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TEA_VARIANTS = [
  { name: '50g bag', value: '50g' },
  { name: '100g bag', value: '100g' },
  { name: '170g bag', value: '170g' },
  { name: '250g bag', value: '250g' },
  { name: '1kg bag', value: '1kg' },
  { name: 'Sampler', value: 'sampler' }
];

export const VariantSelector = ({ value, onValueChange, placeholder = "Select variant" }) => {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {TEA_VARIANTS.map((variant) => (
          <SelectItem key={variant.value} value={variant.name}>
            {variant.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};