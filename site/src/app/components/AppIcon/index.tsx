import Icon from "@/app/components/Icon";
import type { IAppIconProps } from "@/types/ui";
import { BASE_PATH } from "@/app/constants/routes";
import { SERVICE_ICONS, CATEGORY_ICONS } from "@/app/constants/services";

/**
 * Логотип клиента или сервиса
 */
const AppIcon: React.FC<IAppIconProps> = ({ client, service }) => {
  const name = service ? SERVICE_ICONS[service] : client;

  if (!name || name === "text") {
    return (
      <span className="app-icon" aria-hidden="true">
        <Icon name={service ? (CATEGORY_ICONS[service] ?? "grid") : "file"} />
      </span>
    );
  }

  const folder = service ? "services" : "clients";
  const url = `${BASE_PATH}/assets/${folder}/${name}.webp`;

  return (
    <span
      className="app-icon"
      aria-hidden="true"
      style={{ backgroundImage: `var(--${folder}-${name}, url(${url}))` }}
    />
  );
};

export default AppIcon;
