
import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Plus, FileText } from 'lucide-react';
import { FAQManager } from './content/FAQManager';
import { BenefitManager } from './content/BenefitManager';
import { TokenomicsManager } from './content/TokenomicsManager';
import { RoadmapManager } from './content/RoadmapManager';
import { NFTManager } from './content/NFTManager';
import { CommunityManager } from './content/CommunityManager';

type ContentType = 'faqs' | 'benefits' | 'tokenomics' | 'roadmap' | 'nfts' | 'community';

const tableNames = {
  'faqs': 'faqs',
  'benefits': 'benefits',
  'tokenomics': 'tokenomics',
  'roadmap': 'roadmap_phases',
  'nfts': 'nft_collections',
  'community': 'community_links'
} as const;

export function ContentManager() {
  const [activeTab, setActiveTab] = useState<ContentType>('faqs');
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Gerenciar Conteúdo
        </h3>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ContentType)} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="benefits">Benefícios</TabsTrigger>
          <TabsTrigger value="tokenomics">Tokenomics</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="nfts">NFTs</TabsTrigger>
          <TabsTrigger value="community">Comunidade</TabsTrigger>
        </TabsList>

        <TabsContent value="faqs">
          <FAQManager />
        </TabsContent>

        <TabsContent value="benefits">
          <BenefitManager />
        </TabsContent>

        <TabsContent value="tokenomics">
          <TokenomicsManager />
        </TabsContent>

        <TabsContent value="roadmap">
          <RoadmapManager />
        </TabsContent>

        <TabsContent value="nfts">
          <NFTManager />
        </TabsContent>

        <TabsContent value="community">
          <CommunityManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
