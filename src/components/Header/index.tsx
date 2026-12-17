import { Icon } from "../Icon";
import { Admin, Avatar, Logo, SponsorSearch, StyledHeader } from "./styles";

interface HeaderProps {
  search: string;
  searchLabel: string;
  onSearchChange: (value: string) => void;
}

export function Header({ search, searchLabel, onSearchChange }: HeaderProps) {
  return (
    <StyledHeader>
      <Logo>
        <Icon icon="logo" />
      </Logo>
      <SponsorSearch
        type="search"
        placeholder={searchLabel}
        aria-label={searchLabel}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <Admin>
        <Avatar>A</Avatar> Admin
      </Admin>
    </StyledHeader>
  );
}
