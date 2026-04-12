import React from 'react'
import {
  FaAnchor,
  FaPlane,
  FaHospital,
  FaGraduationCap,
  FaShoppingCart,
  FaUmbrella,
  FaBuilding,
  FaFutbol,
  FaUsers,
  FaRuler,
  FaSun,
  FaMapPin,
  FaMountain,
  FaCalendar,
} from 'react-icons/fa'

type IconName = 
  | 'FaAnchor'
  | 'FaPlane'
  | 'FaHospital'
  | 'FaGraduationCap'
  | 'FaShoppingCart'
  | 'FaUmbrella'
  | 'FaBuilding'
  | 'FaFutbol'
  | 'FaUsers'
  | 'FaRuler'
  | 'FaSun'
  | 'FaMapPin'
  | 'FaMountain'
  | 'FaCalendar'

const iconMap: Record<IconName, React.ReactNode> = {
  FaAnchor: <FaAnchor />,
  FaPlane: <FaPlane />,
  FaHospital: <FaHospital />,
  FaGraduationCap: <FaGraduationCap />,
  FaShoppingCart: <FaShoppingCart />,
  FaUmbrella: <FaUmbrella />,
  FaBuilding: <FaBuilding />,
  FaFutbol: <FaFutbol />,
  FaUsers: <FaUsers />,
  FaRuler: <FaRuler />,
  FaSun: <FaSun />,
  FaMapPin: <FaMapPin />,
  FaMountain: <FaMountain />,
  FaCalendar: <FaCalendar />,
}

export function getIcon(iconName: string): React.ReactNode {
  return iconMap[iconName as IconName] || null
}
