
export function GetAqiStatus(aqi: number) {
  if (aqi <= 50) {
    return {
      label: "Good",
      color: "text-green-700",
      badge: "bg-green-100",
      circle: "border-green-400 bg-green-100",
    };
  }

  if (aqi <= 100) {
    return {
      label: "Satisfactory",
      color: "text-lime-700",
      badge: "bg-lime-100",
      circle: "border-lime-400 bg-lime-100",
    };
  }

  if (aqi <= 200) {
    return {
      label: "Moderate",
      color: "text-orange-600",
      badge: "bg-orange-100",
      circle: "border-orange-400 bg-orange-100",
    };
  }

  if (aqi <= 300) {
    return {
      label: "Poor",
      color: "text-red-600",
      badge: "bg-red-100",
      circle: "border-red-400 bg-red-100",
    };
  }

  if (aqi <= 400) {
    return {
      label: "Very Poor",
      color: "text-purple-700",
      badge: "bg-purple-100",
      circle: "border-purple-400 bg-purple-100",
    };
  }

  return {
    label: "Severe",
    color: "text-red-800",
    badge: "bg-red-200",
    circle: "border-red-600 bg-red-100",
  };
}
