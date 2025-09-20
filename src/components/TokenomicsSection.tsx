
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Coins, Users, Zap, Shield, Heart } from 'lucide-react';

const TokenomicsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const tokenomicsData = [
    {
      name: t('tokenomics.airdrop'),
      percentage: 30,
      description: t('tokenomics.airdropDesc'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: t('tokenomics.presale'),
      percentage: 30,
      description: t('tokenomics.presaleDesc'),
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: t('tokenomics.socialCause'),
      percentage: 10,
      description: t('tokenomics.socialCauseDesc'),
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: t('tokenomics.initialLiquidity'),
      percentage: 10,
      description: t('tokenomics.initialLiquidityDesc'),
      color: 'from-orange-500 to-red-500'
    },
    {
      name: t('tokenomics.marketingPartnerships'),
      percentage: 10,
      description: t('tokenomics.marketingPartnershipsDesc'),
      color: 'from-indigo-500 to-blue-500'
    },
    {
      name: t('tokenomics.developmentMaintenance'),
      percentage: 5,
      description: t('tokenomics.developmentMaintenanceDesc'),
      color: 'from-yellow-500 to-orange-500'
    },
    {
      name: t('tokenomics.teamAdvisors'),
      percentage: 5,
      description: t('tokenomics.teamAdvisorsDesc'),
      color: 'from-gray-500 to-slate-500'
    }
  ];

  const tokenInfo = [
    { label: t('tokenomics.name'), value: 'Nutria Token' },
    { label: t('tokenomics.symbol'), value: '$NTR' },
    { label: t('tokenomics.network'), value: 'Polygon' },
    { label: t('tokenomics.supply'), value: '1,000,000,000 NTR' },
  ];

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const getColorFromGradient = (gradientClass: string) => {
    const colorMap: { [key: string]: string } = {
      'from-blue-500 to-cyan-500': '#3B82F6',
      'from-green-500 to-emerald-500': '#10B981',
      'from-purple-500 to-pink-500': '#8B5CF6',
      'from-orange-500 to-red-500': '#F97316',
      'from-indigo-500 to-blue-500': '#6366F1',
      'from-yellow-500 to-orange-500': '#EAB308',
      'from-gray-500 to-slate-500': '#6B7280'
    };
    return colorMap[gradientClass] || '#6B7280';
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-100 dark:bg-background border border-gray-300 dark:border-border rounded-lg p-4 shadow-lg">
          <p className="font-semibold text-gray-900 dark:text-foreground">{data.name}</p>
          <p className="text-nutria-green">{data.percentage}%</p>
          <p className="text-sm text-gray-600 dark:text-muted-foreground mt-1">{data.description}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="tokenomics" className="py-20 bg-card/30 dark:bg-card/30 bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
              {t('tokenomics.title')}
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto">
            {t('tokenomics.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Token Information */}
          <div className="animate-slide-up">
            {/* Token Info Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {tokenInfo.map((info, index) => (
                <div
                  key={index}
                  className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-sm text-gray-600 dark:text-muted-foreground mb-1">{info.label}</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-foreground">{info.value}</div>
                </div>
              ))}
            </div>

            {/* Distribution List */}
            <div className="space-y-4">
              {tokenomicsData.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    activeIndex === index
                      ? 'bg-nutria-green/10 border-nutria-green/30 shadow-lg scale-105'
                      : 'bg-background border-border hover:border-nutria-green/20'
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 bg-gradient-to-br ${item.color}`}
                  >
                    <div className="text-white font-bold text-base">
                      {item.percentage}%
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-gray-900 dark:text-foreground">{item.name}</span>
                      <span className="text-xl font-bold text-gray-900 dark:text-foreground">
                        {item.percentage}%
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pie Chart */}
          <div className="animate-fade-in">
            <div className="relative p-8 bg-background rounded-3xl border border-border shadow-lg">
              <h3 className="text-xl font-bold text-center mb-6 text-gray-900 dark:text-foreground">
                {t('tokenomics.distribution')}
              </h3>
              
              <div className="h-96 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tokenomicsData}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      innerRadius={60}
                      paddingAngle={2}
                      dataKey="percentage"
                      onMouseEnter={onPieEnter}
                      onMouseLeave={onPieLeave}
                    >
                      {tokenomicsData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={getColorFromGradient(entry.color)}
                          stroke={activeIndex === index ? getColorFromGradient(entry.color) : 'none'}
                          strokeWidth={activeIndex === index ? 3 : 0}
                          style={{
                            filter: activeIndex === index ? 'brightness(1.1)' : 'none',
                            transform: activeIndex === index ? 'scale(1.05)' : 'scale(1)',
                            transformOrigin: 'center',
                            transition: 'all 0.3s ease',
                          }}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>

                {/* Center Label */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">1B</div>
                    <div className="text-sm text-muted-foreground">{t('tokenomics.totalSupply')}</div>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-nutria-green/10 rounded-xl border border-nutria-green/20">
                  <div className="text-lg font-bold text-nutria-green">60%</div>
                  <div className="text-xs text-muted-foreground">Airdrop + Pré-venda</div>
                </div>
                <div className="text-center p-4 bg-nutria-orange/10 rounded-xl border border-nutria-orange/20">
                  <div className="text-lg font-bold text-nutria-orange">20%</div>
                  <div className="text-xs text-muted-foreground">Liquidez + Marketing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenomicsSection;
