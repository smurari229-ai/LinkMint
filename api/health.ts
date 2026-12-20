type Response = {
  status(code: number): Response;
  json(body: unknown): void;
};

export default function handler(_req: { method?: string }, res: Response) {
  return res.status(200).json({
    ok: true,
    service: 'LinkMint API',
    timestamp: new Date().toISOString(),
  });
}
