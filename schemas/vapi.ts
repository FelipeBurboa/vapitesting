import { z } from "zod";

export const commonQuerySchema = z.object({
  limit: z.number().min(0).max(1000).optional(),
  createdAtGt: z.string().datetime().optional(),
  createdAtLt: z.string().datetime().optional(),
  createdAtGe: z.string().datetime().optional(),
  createdAtLe: z.string().datetime().optional(),
  updatedAtGt: z.string().datetime().optional(),
  updatedAtLt: z.string().datetime().optional(),
  updatedAtGe: z.string().datetime().optional(),
  updatedAtLe: z.string().datetime().optional(),
});

export const assistantSchema = z
  .object({
    id: z.string(),
    orgId: z.string(),
    name: z.string(),
    voice: z.object({
      voiceId: z.string(),
      provider: z.string(),
    }),
    createdAt: z.string(),
    updatedAt: z.string(),
    model: z.object({
      model: z.string(),
      toolIds: z.array(z.string()).optional(),
      messages: z.array(z.any()).optional(),
      provider: z.string(),
      temperature: z.number().optional(),
    }),
    firstMessage: z.string().optional(),
    voicemailMessage: z.string().optional(),
    endCallMessage: z.string().optional(),
    transcriber: z
      .object({
        language: z.string(),
        provider: z.string(),
      })
      .optional(),
    endCallPhrases: z.array(z.string()).optional(),
    startSpeakingPlan: z.any().optional(),
    isServerUrlSecretSet: z.boolean().optional(),
  })
  .passthrough();

export type Assistant = z.infer<typeof assistantSchema>;

// Tool schemas
export const toolSchema = z
  .object({
    id: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    type: z.string(),
    function: z.object({
      name: z.string(),
      description: z.string().optional(),
      parameters: z.any().optional(),
    }),
    messages: z.array(z.any()).optional(),
    orgId: z.string(),
    server: z
      .object({
        url: z.string(),
        headers: z.record(z.string(), z.string()).optional(),
      })
      .optional(),
  })
  .passthrough(); // Allow additional fields

export type Tool = z.infer<typeof toolSchema>;

// Call schemas
export const callSchema = z
  .object({
    id: z.string(),
    orgId: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    type: z
      .enum([
        "inboundPhoneCall",
        "outboundPhoneCall",
        "webCall",
        "vapi.websocketCall",
      ])
      .nullable()
      .optional(),
    costs: z.array(z.any()).nullable().optional(),
    messages: z.array(z.any()).nullable().optional(),
    phoneCallTransport: z.enum(["sip", "pstn"]).nullable().optional(),
    status: z
      .enum([
        "scheduled",
        "queued",
        "ringing",
        "in-progress",
        "forwarding",
        "ended",
      ])
      .nullable()
      .optional(),
    endedReason: z.string().nullable().optional(),
    destination: z.any().nullable().optional(),
    startedAt: z.string().nullable().optional(),
    endedAt: z.string().nullable().optional(),
    cost: z.number().nullable().optional(),
    costBreakdown: z.any().nullable().optional(),
    artifactPlan: z.any().nullable().optional(),
    analysis: z.any().nullable().optional(),
    monitor: z.any().nullable().optional(),
    artifact: z.any().nullable().optional(),
    campaignId: z.string().nullable().optional(),
    assistantId: z.string().nullable().optional(),
    assistant: z.any().nullable().optional(),
    assistantOverrides: z.any().nullable().optional(),
    squadId: z.string().nullable().optional(),
    squad: z.any().nullable().optional(),
    workflowId: z.string().nullable().optional(),
    workflow: z.any().nullable().optional(),
    workflowOverrides: z.any().nullable().optional(),
    phoneNumberId: z.string().nullable().optional(),
    phoneNumber: z.any().nullable().optional(),
    customerId: z.string().nullable().optional(),
    customer: z.any().nullable().optional(),
    name: z.string().nullable().optional(),
    schedulePlan: z.any().nullable().optional(),
    transport: z.any().nullable().optional(),
    phoneCallProvider: z
      .enum(["twilio", "vonage", "vapi", "telnyx"])
      .nullable()
      .optional(),
    phoneCallProviderId: z.string().nullable().optional(),
    transcript: z.string().nullable().optional(),
    recordingUrl: z.string().nullable().optional(),
    stereoRecordingUrl: z.string().nullable().optional(),
    webCallUrl: z.string().nullable().optional(),
    summary: z.string().nullable().optional(),
  })
  .passthrough()
  .transform((data) => {
    const artifact = data.artifact as any;
    return {
      ...data,
      transcript: artifact?.transcript || data.transcript,
      recordingUrl: artifact?.recordingUrl || data.recordingUrl,
      stereoRecordingUrl:
        artifact?.stereoRecordingUrl || data.stereoRecordingUrl,
      summary: data.analysis?.summary || data.summary,
    };
  });

export type Call = z.infer<typeof callSchema>;

export const callQuerySchema = commonQuerySchema.extend({
  id: z.string().optional(),
  assistantId: z.string().optional(),
  phoneNumberId: z.string().optional(),
});

export type CommonQueryParams = z.infer<typeof commonQuerySchema>;
export type CallQueryParams = z.infer<typeof callQuerySchema>;
