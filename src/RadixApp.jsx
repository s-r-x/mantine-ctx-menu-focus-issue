import { Theme } from "@radix-ui/themes";
import { ContextMenu } from "@radix-ui/themes";

export default function RadixApp() {
  return (
    <Theme>
      <ContextMenu.Root>
        <ContextMenu.Trigger>
          <span
            style={{
              border: "1px dashed var(--green-10)",
              padding: "0.5rem",
              color: "var(--green-10)",
            }}
            tabIndex={0}
          >
            Radix ctx menu
          </span>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item>One</ContextMenu.Item>
          <ContextMenu.Item>Two</ContextMenu.Item>
          <ContextMenu.Item>Three</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
    </Theme>
  );
}
