export type AgentTool = {
	name: string;
	description: string;
};

export function agentToolProps(tool?: AgentTool) {
	return tool
		? { toolname: tool.name, tooldescription: tool.description }
		: {};
}

export const agentHoneypotProps = {
	'data-agent-honeypot': 'true',
} as const;
