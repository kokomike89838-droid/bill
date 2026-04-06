
import React from 'react';

export const About = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">About KorexPrime</h2>
        <div className="mt-6 flex flex-col gap-x-8 gap-y-20 lg:flex-row">
          <div className="lg:w-full lg:max-w-2xl lg:flex-auto">
            <p className="text-xl leading-8 text-gray-600">
              KorexPrime is dedicated to bringing you the finest selection of electronics and fashion. 
              Our mission is to combine quality, style, and affordability in one seamless shopping experience.
            </p>
            <div className="mt-10 max-w-xl text-base leading-7 text-gray-700">
              <p>
                Founded in 2023, we started with a simple idea: that premium products shouldn't come with a premium price tag. 
                We scour the globe for the best manufacturers and bring their products directly to you, cutting out the middlemen.
              </p>
              <p className="mt-10">
                Whether you're looking for the latest noise-canceling headphones or a stylish leather bag for your commute, 
                KorexPrime has something for everyone. We believe in products that last, designs that inspire, and service that exceeds expectations.
              </p>
            </div>
          </div>
          <div className="lg:flex lg:flex-auto lg:justify-center">
            <dl className="w-64 space-y-8 xl:w-80">
              <div className="flex flex-col-reverse gap-y-4">
                <dt className="text-base leading-7 text-gray-600">Transactions every 24 hours</dt>
                <dd className="text-5xl font-semibold tracking-tight text-gray-900">44 million</dd>
              </div>
              <div className="flex flex-col-reverse gap-y-4">
                <dt className="text-base leading-7 text-gray-600">Assets under holding</dt>
                <dd className="text-5xl font-semibold tracking-tight text-gray-900">$119 trillion</dd>
              </div>
              <div className="flex flex-col-reverse gap-y-4">
                <dt className="text-base leading-7 text-gray-600">New users annually</dt>
                <dd className="text-5xl font-semibold tracking-tight text-gray-900">46,000</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};
