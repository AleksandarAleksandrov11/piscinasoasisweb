import { describe, expect, it } from 'vitest';
import { quoteOptions, validateQuote } from './oasis';
describe('Quote assistant rules', () => {
 it('requires a name', () => { expect(validateQuote('name', '')).not.toBe(''); expect(validateQuote('name', 'Manuel')).toBe(''); });
 it('requires a valid phone', () => { expect(validateQuote('phone', '123')).not.toBe(''); expect(validateQuote('phone', '634 70 13 32')).toBe(''); });
 it('offers the six requested services', () => { expect(quoteOptions).toEqual(['Mantenimiento', 'Rehabilitación', 'Reforma integral', 'Limpieza', 'Reparación', 'Otro']); expect(validateQuote('service', 'Otro')).toBe(''); expect(validateQuote('service', 'invalid')).not.toBe(''); });
 it('requires a pool location', () => { expect(validateQuote('location', ' ')).not.toBe(''); expect(validateQuote('location', 'Madrid')).toBe(''); });
 it('requires a description', () => { expect(validateQuote('details', '')).not.toBe(''); expect(validateQuote('details', 'Necesito limpiar mi piscina')).toBe(''); });
});
