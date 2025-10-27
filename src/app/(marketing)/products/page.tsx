import React from 'react';
import { Container } from '@/components/ui/Container';
import { products } from '@/data/products';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              <span className="block">Our Products</span>
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                我们的产品
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Cutting-edge embodied AI products / 前沿的具身智能产品
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-sm transition-all duration-300 hover:shadow-xl dark:border-gray-800 dark:from-gray-900 dark:to-gray-900/50"
              >
                <div className="mb-4 inline-block rounded-full bg-brand-deep/10 px-3 py-1 text-sm font-semibold text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                  {product.category.en} / {product.category.zh}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {product.name.en}
                </h3>
                <p className="mt-1 text-xl text-gray-700 dark:text-gray-300">
                  {product.name.zh}
                </p>
                
                <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
                  {product.description.en}
                </p>
                <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                  {product.description.zh}
                </p>

                <Link
                  href="/contact"
                  className="group/link mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep transition-colors hover:text-brand-amber dark:text-brand-amber dark:hover:text-brand-deep"
                >
                  Learn More / 了解更多
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>

                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r from-brand-deep to-brand-amber transition-all duration-300 group-hover:w-full dark:from-brand-amber dark:to-brand-deep" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
