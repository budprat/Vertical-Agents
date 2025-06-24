
-- Create agents table to store AI agent configurations
CREATE TABLE public.agents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  template_id TEXT,
  persona_config JSONB DEFAULT '{}',
  knowledge_base JSONB DEFAULT '{}',
  workflow_config JSONB DEFAULT '{}',
  branding_config JSONB DEFAULT '{}',
  deployment_config JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on agents table
ALTER TABLE public.agents ENABLE ROW LEVEL SECURITY;

-- Create policies for agents table
CREATE POLICY "Users can view their own agents" 
  ON public.agents 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own agents" 
  ON public.agents 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own agents" 
  ON public.agents 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own agents" 
  ON public.agents 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_agents_updated_at 
  BEFORE UPDATE ON public.agents 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Create agent_templates table for template configurations
CREATE TABLE public.agent_templates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'general',
  icon_url TEXT,
  default_config JSONB DEFAULT '{}',
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on agent_templates (public read access)
ALTER TABLE public.agent_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view public templates" 
  ON public.agent_templates 
  FOR SELECT 
  USING (is_public = true);

-- Insert some default templates
INSERT INTO public.agent_templates (name, description, category, default_config) VALUES
('Customer Support Agent', 'Friendly and helpful customer service assistant', 'customer-service', '{"persona": {"personality": "helpful", "tone": "professional"}, "capabilities": ["customer_support", "faq"]}'),
('Sales Assistant', 'Engaging sales support agent for lead qualification', 'sales', '{"persona": {"personality": "engaging", "tone": "persuasive"}, "capabilities": ["lead_qualification", "product_info"]}'),
('Technical Support', 'Expert technical support agent for troubleshooting', 'technical', '{"persona": {"personality": "analytical", "tone": "technical"}, "capabilities": ["troubleshooting", "technical_docs"]}'),
('Content Creator', 'Creative writing and content generation assistant', 'creative', '{"persona": {"personality": "creative", "tone": "engaging"}, "capabilities": ["content_writing", "brainstorming"]}');
