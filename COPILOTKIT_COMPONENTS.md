# CopilotKit Components Reference

This guide explains all the different components available in CopilotKit for your Next.js application.

## 📦 Package Structure

CopilotKit has three main packages:
- `@copilotkit/react-core` - Core functionality and provider
- `@copilotkit/react-ui` - Pre-built UI components
- `@copilotkit/runtime` - Backend runtime for AI operations

---

## 🎯 Core Components (`@copilotkit/react-core`)

### 1. **CopilotKit** (Provider)
**Purpose:** Root provider that wraps your app and provides AI capabilities to all child components.

**Usage:**
```tsx
import {CopilotKit} from "@copilotkit/react-core";

<CopilotKit runtimeUrl="/api/copilotkit" agent="your_agent_name">
  {children}
</CopilotKit>
```

**Props:**
- `runtimeUrl` - API endpoint for CopilotKit backend
- `agent` - Name of the AI agent to use
- `publicApiKey` - Optional public API key

**Where to use:** In your root layout (already set up in `app/layout.tsx`)

---

### 2. **CopilotContext**
**Purpose:** Context hook for accessing Copilot state and methods programmatically.

**Usage:**
```tsx
import { useCopilotContext } from "@copilotkit/react-core";

function MyComponent() {
  const context = useCopilotContext();
  // Access copilot state, send messages, etc.
}
```

---

### 3. **CopilotTask**
**Purpose:** Define and execute background tasks with AI assistance.

**Usage:**
```tsx
import { useCopilotTask } from "@copilotkit/react-core";

const { run, status } = useCopilotTask({
  instructions: "Analyze the data and generate a report",
  data: myData,
});
```

---

## 🎨 UI Components (`@copilotkit/react-ui`)

### 1. **CopilotSidebar** ✅ (Currently Using)
**Purpose:** A fixed sidebar that appears on the right side of the screen.

**Features:**
- Always visible (unless collapsed)
- Fixed position on the right
- Best for persistent AI assistance
- Full-height sidebar

**Usage:**
```tsx
import { CopilotSidebar } from "@copilotkit/react-ui";

<CopilotSidebar />
```

**Current Implementation:** You're using this wrapped in `CollapsibleSidebar` component

---

### 2. **CopilotChat**
**Purpose:** Embeddable chat interface that can be placed anywhere in your content.

**Features:**
- Inline chat component
- Can be embedded in any part of your UI
- Flexible sizing and positioning
- Good for dedicated chat pages

**Usage:**
```tsx
import { CopilotChat } from "@copilotkit/react-ui";

<CopilotChat
  labels={{
    title: "Your Assistant",
    initial: "Hi! How can I help you?",
  }}
/>
```

**Props:**
- `labels` - Customize text labels
- `makeSystemMessage` - Custom system message generator
- `showResponseButton` - Show/hide response button

**When to use:** When you want chat embedded in a specific page section

---

### 3. **CopilotPopup**
**Purpose:** A popup/modal-style chat that appears over content.

**Features:**
- Appears as a floating popup
- Can be positioned anywhere
- Minimizable
- Less intrusive than sidebar
- Good for mobile/responsive designs

**Usage:**
```tsx
import { CopilotPopup } from "@copilotkit/react-ui";

<CopilotPopup
  labels={{
    title: "AI Assistant",
    initial: "Ask me anything!",
  }}
  defaultOpen={false}
/>
```

**Props:**
- `defaultOpen` - Whether popup is open by default
- `labels` - Customize text
- `clickOutsideToClose` - Click outside to close

**When to use:** When you want a less prominent AI assistant that users can dismiss

---

### 4. **CopilotModal**
**Purpose:** Full-screen modal dialog for AI interactions.

**Features:**
- Takes over entire screen
- Focus mode for complex tasks
- Blocks background interaction
- Good for important AI workflows

**Usage:**
```tsx
import { CopilotModal } from "@copilotkit/react-ui";

<CopilotModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
/>
```

**Props:**
- `isOpen` - Control modal visibility
- `onClose` - Callback when modal closes

**When to use:** For focused AI interactions or complex multi-step tasks

---

### 5. **CopilotDevConsole**
**Purpose:** Developer console for debugging CopilotKit.

**Features:**
- Shows AI messages and state
- Debug mode tools
- Event logs
- Performance metrics

**Usage:**
```tsx
import { CopilotDevConsole } from "@copilotkit/react-ui";

// Only in development
{process.env.NODE_ENV === 'development' && <CopilotDevConsole />}
```

**When to use:** During development to debug AI interactions

---

## 🔄 Version Differences

### V1 vs V2

Your project uses **v2** components from `@copilotkit/react-core/v2`:
- V2 has improved styling and customization
- Better TypeScript support
- More flexible component APIs

**Import paths:**
```tsx
// V1 (legacy)
import { CopilotSidebar } from "@copilotkit/react-ui";

// V2 (recommended)
import { CopilotSidebar } from "@copilotkit/react-core/v2";
```

---

## 🎯 Quick Comparison

| Component | Use Case | Visibility | Best For |
|-----------|----------|------------|----------|
| **CopilotSidebar** | Persistent assistant | Always visible (right side) | Desktop apps, dashboards |
| **CopilotChat** | Embedded chat | Inline in content | Dedicated chat pages |
| **CopilotPopup** | Floating assistant | Minimizable popup | Mobile, responsive sites |
| **CopilotModal** | Focused mode | Full-screen overlay | Complex workflows |

---

## 💡 Example: Switching Components

### Replace Sidebar with Popup:
```tsx
// In app/layout.tsx (or CollapsibleSidebar.tsx)
import { CopilotPopup } from "@copilotkit/react-ui";

<CopilotPopup 
  labels={{
    title: "AI Assistant",
    initial: "Hi! How can I help you today?",
  }}
  defaultOpen={false}
/>
```

### Use Multiple Components:
```tsx
// You can use different components on different pages!

// Home page - Sidebar
<CopilotSidebar />

// Contact page - Embedded chat
<CopilotChat />

// Modal for specific tasks
{showModal && <CopilotModal isOpen={true} onClose={() => setShowModal(false)} />}
```

---

## 🛠️ Your Current Setup

**Current Components:**
- ✅ `CopilotKit` - Provider in `layout.tsx`
- ✅ `CopilotSidebar` - Via `CollapsibleSidebar` component
- ⚠️ V2 from `@copilotkit/react-core/v2`

**API Endpoint:**
- `/api/copilotkit` (defined in `app/api/copilotkit/route.ts`)

**Agent:**
- `fruit_veg_agent`

---

## 📚 Additional Resources

- [CopilotKit Documentation](https://docs.copilotkit.ai)
- [Component API Reference](https://docs.copilotkit.ai/reference/components)
- [GitHub Examples](https://github.com/CopilotKit/CopilotKit/tree/main/examples)

---

## 🚀 Next Steps

1. **Try different components** - Replace CopilotSidebar with CopilotPopup
2. **Customize styling** - Add custom CSS/Tailwind classes
3. **Add hooks** - Use `useCopilotAction`, `useCopilotReadable` for custom functionality
4. **Multiple instances** - Use different components on different routes

