import type { MDXComponents } from 'mdx/types';
import { sharedMdxComponents } from '@/components/mdx/MdxContent';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...sharedMdxComponents,
    ...components,
  };
}
