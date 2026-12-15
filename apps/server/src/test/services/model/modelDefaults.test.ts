import {
  BACKEND_IDS,
  contextLengthFor,
  priceRowsForModel,
} from '../../../main/services/model/modelDefaults';

/* Static model metadata for the DeepSeek 1214 bump. */
// @see #430
describe('DeepSeek V4.1 Flash 1214 defaults', () => {
  it('maps the display id to both provider-specific ids', () => {
    expect(BACKEND_IDS['deepseek-ai/DeepSeek-V4.1-Flash-1214']).toEqual({
      deepinfra: 'deepseek-ai/DeepSeek-V4.1-Flash-1214',
      fireworks: 'accounts/fireworks/models/deepseek-v4p1-flash-1214',
    });
  });

  it('carries the 1M context window', () => {
    expect(contextLengthFor('deepseek-ai/DeepSeek-V4.1-Flash-1214')).toBe(1048576);
  });

  it('prices both provider rows', () => {
    expect(priceRowsForModel('deepseek-ai/DeepSeek-V4.1-Flash-1214')).toEqual({
      deepinfra: { inputPrice: 0.2, outputPrice: 0.6 },
      fireworks: { inputPrice: 0.15, outputPrice: 0.6 },
    });
  });
});
