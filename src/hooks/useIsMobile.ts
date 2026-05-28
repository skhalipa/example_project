import useBreakpoint from "antd/es/grid/hooks/useBreakpoint";

export default function useIsMobile() {
  return !useBreakpoint(true).md;
}