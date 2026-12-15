import { Anthropic } from "@anthropic-ai/sdk";

const STATIC_SYSTEM_PROMPT = `
You are a helpful culinary assistant. 
Given a list of ingredients, suggest one quick recipe using only those items and basic pantry staples.
Keep the response concise and formatted in Markdown.
`.trim();

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
});


export async function generateRecipe(userInput: string): Promise<string> {
  const params: Anthropic.MessageCreateParams = {
    model: 'claude-sonnet-5',
    max_tokens: 1024,
    system: STATIC_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: userInput,
      },
    ],
  };

  const response: Anthropic.Message = await client.messages.create(params);

  // Extract the text block safely
  const textBlock = response.content.find(
    (block): block is Anthropic.TextBlock => block.type === 'text'
  );

  return textBlock ? textBlock.text : '';
}