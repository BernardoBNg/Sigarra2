import React from 'react';
import Image from 'next/image';

const StudentProfile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 border-b-2 border-cyan">
        Bernardo Alexandre Batista Ng
      </h1>
      <div className="flex items-center mb-4">
        <div className="relative mr-4">
          <Image src="/placeholder-avatar.jpg" alt="Profile" width={128} height={160} className="object-cover rounded" />
          <div className="absolute bottom-0 left-0 w-6 h-6 bg-watermelon rounded-full flex items-center justify-center text-white text-xs">✏️</div>
        </div>
        <div>
          <p className="text-lg font-mono">202303824</p>
          <p className="text-base">up202303824@edu.icbas.up.pt <span className="text-cyan">ℹ️</span></p>
        </div>
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Mestrado Integrado em Medicina</h2>
        <p className="text-sm text-gray-600">Instituto de Ciências Biomédicas Abel Salazar</p>
        <p>Ano Curricular: 3</p>
        <p>Estado Atual: A Frequentar</p>
        <p>Ano de Inscrição: 2023/2024</p>
      </div>
      <div className="bg-gray-100 p-4 rounded">
        <h3>Dados Sociodemográficos <span className="float-right">+</span></h3>
        {/* Collapsible content */}
      </div>
    </div>
  );
};

export default StudentProfile;