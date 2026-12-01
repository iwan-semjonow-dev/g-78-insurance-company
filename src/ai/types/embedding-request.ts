export interface GeminiEmbeddingRequest {
  model: string;
  outputDimensionality?: number;
  content: {
    parts: Array<{ text: string }>;
  };
}
