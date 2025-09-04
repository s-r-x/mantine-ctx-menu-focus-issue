import { MantineProvider } from "@mantine/core";
import { ContextMenuProvider } from "mantine-contextmenu";
import { useContextMenu } from "mantine-contextmenu";

const MenuExample = () => {
  {
    const { showContextMenu } = useContextMenu();
    return (
      <span
        style={{
          color: "var(--red-11)",
          border: "1px dashed var(--red-11)",
          padding: "0.5rem",
        }}
        tabIndex={0}
        onContextMenu={showContextMenu([
          {
            key: "one",
            onClick: () => {},
          },
          {
            key: "two",
            onClick: () => {},
          },
          {
            key: "three",
            onClick: () => {},
          },
        ])}
      >
        Mantine ctx menu
      </span>
    );
  }
};
export default function MantineApp() {
  return (
    <MantineProvider>
      <ContextMenuProvider>
        <MenuExample />
      </ContextMenuProvider>
    </MantineProvider>
  );
}
