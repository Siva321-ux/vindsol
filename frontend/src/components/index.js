/**
 * src/components/index.js
 * Barrel export — re-exports all common UI components so screens can use:
 *   import { FormInput, Button, StepIndicator } from '../components';
 */

export { default as Badge }          from './common/Badge';
export { default as Button }         from './common/Button';
export { default as CTABanner }      from './common/CTABanner';
export { default as CategoryChip }   from './common/CategoryChip';
export { default as DropdownSelect } from './common/DropdownSelect';
export { default as FormInput }      from './common/FormInput';
export { default as ProductCard }    from './common/ProductCard';
export { default as QuickActionCard }from './common/QuickActionCard';
export { default as SearchBar }      from './common/SearchBar';
export { default as SliderInput }    from './common/SliderInput';
export { default as StepIndicator }  from './common/StepIndicator';
export { default as ToggleButton }   from './common/ToggleButton';
export { default as Header }        from './common/Header';
export { default as ErrorBoundary, withErrorBoundary } from './common/ErrorBoundary';
export { default as RecommendationReasoningView } from './common/RecommendationReasoningView';
export { FloatingSizingBadge } from './common/SizingToolCard';
export { default as FloatingCompareBar } from './common/FloatingCompareBar';
export { default as VaioSpecTable, VAIO_SPEC_DATA } from './common/VaioSpecTable';


