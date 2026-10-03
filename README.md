# OpenClaw Gemini Search Plugin

A plugin for [OpenClaw](https://github.com/openclaw) that enables Gemini search capabilities for AI agents.

## What it does

This plugin adds a `gemini_search` tool that allows the AI agent to search the web for current information. When the agent needs up-to-date data, news, or facts beyond its training data, it can use this tool to find the information on Google.

## Features

- Searches Google with automatic "gemini" prefix for AI results
- Scrapes relevant content from search results
- Returns error messages when something fails
- Includes skill documentation for the AI agent

## Installation

1. Copy the `gemini_search` folder to your OpenClaw plugins directory
2. Restart OpenClaw
3. Add `gemini_search` to your agent's tools allowlist

## Configuration

No API keys required. The plugin works out of the box.

## Usage

The agent automatically uses this tool when:
- User asks about current events or news
- Information needs to be verified or is recent
- The topic is after the agent's training cutoff

### Tool Schema

```json
{
  "name": "gemini_search",
  "description": "Search Google for information. Adds 'gemini' to query to get AI results.",
  "parameters": {
    "type": "object",
    "properties": {
      "query": {
        "type": "string",
        "description": "Search query (without 'gemini' prefix - it's added automatically)"
      }
    },
    "required": ["query"]
  }
}
```

## Files

```
gemini_search/
├── openclaw.plugin.json    # Plugin manifest
├── gemini-search.ts          # Tool implementation
└── skills/
    └── gemini-search.md      # Agent instructions
```

## Requirements

- OpenClaw gateway
- Internet connection (for Google searches)

## License

MIT
