# Fuse Hawaii HVAC Estimation System

A comprehensive HVAC estimation system designed specifically for Fuse Hawaii, providing accurate cost estimates for AC units and HVAC system installation or repair services on Oahu, Hawaii.

## Features

### 🏠 Property Assessment
- **Property Information**: Customer details, address, property type
- **Size Analysis**: Square footage, bedrooms, bathrooms
- **Property Type Support**: Residential, commercial, and industrial properties

### ❄️ HVAC System Options
- **Multiple System Types**:
  - Split System (most common)
  - Package Unit (space-saving)
  - Mini-Split (ductless)
  - Heat Pump (heating & cooling)

### 🏭 Brand Options
- **Premium Brands**: Carrier, Trane, Lennox
- **Value Brands**: Rheem, Goodman
- **Mini-Split Specialists**: Mitsubishi, Daikin, LG, Fujitsu

### ⚡ Efficiency Levels
- **Standard**: 13-14 SEER (basic efficiency)
- **High Efficiency**: 15-16 SEER (energy savings)
- **Premium**: 17+ SEER (maximum efficiency)

### 🛠️ Additional Services
- Ductwork installation/repair
- Smart thermostat installation
- Air purification systems
- Dehumidifiers
- Extended warranties
- Maintenance plans

### 📊 Hawaii-Specific Pricing
- **Location-Adjusted Costs**: Accounts for Hawaii's higher costs
- **Humidity Factors**: Adjusted tonnage calculations for tropical climate
- **Shipping Costs**: Included in pricing for island delivery
- **Labor Rates**: Hawaii-specific contractor rates

## How to Use

### 1. Enter Property Information
- Fill in customer name and property address
- Select property type (residential/commercial/industrial)
- Enter square footage, bedrooms, and bathrooms

### 2. Choose HVAC Requirements
- Select service type (new installation, replacement, repair, maintenance)
- Choose preferred system type
- Select efficiency level
- Specify number of zones needed

### 3. Add Additional Services
- Check boxes for any additional services needed
- Options include ductwork, thermostats, air purifiers, etc.

### 4. Generate Estimates
- Click "Generate Estimates" to create multiple brand options
- System automatically calculates appropriate tonnage for Hawaii climate
- Estimates are sorted by total price (lowest to highest)

### 5. Export to Excel
- Click "Export to Excel" to download detailed estimates
- Excel file includes summary and detailed sheets
- Filename includes customer name and date

## Technical Details

### Tonnage Calculation
The system uses Hawaii-specific calculations:
- Base: 400 sq ft per ton (more conservative than mainland 500 sq ft/ton)
- Bedroom adjustment: +0.5 tons per bedroom
- Property type multipliers: Commercial (1.2x), Industrial (1.5x)
- Hawaii humidity factor: 1.15x

### Pricing Structure
- **Equipment Costs**: Brand-specific base prices + per-ton costs
- **Labor Costs**: Service-specific base + per-ton rates
- **Additional Services**: Fixed pricing for add-ons
- **Hawaii Factors**: Location multipliers for different islands

### Brand Features
Each brand includes unique features:
- **Carrier**: Infinity Control System, Greenspeed Intelligence
- **Trane**: Climatuff Compressor, CleanEffects Air Filtration
- **Lennox**: iComfort S30 Thermostat, PureAir Air Purification
- **Mitsubishi**: Inverter Technology, Diamond Quality
- **Daikin**: Intelligent Eye Sensor, Coanda Airflow

## File Structure

```
├── index.html          # Main application interface
├── style.css           # Modern, responsive styling
├── script.js           # HVAC estimation logic
└── README.md           # This documentation
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies

- **Font Awesome 6.0**: Icons and visual elements
- **SheetJS (XLSX)**: Excel file generation
- **Modern CSS**: Grid, Flexbox, and CSS Variables

## Hawaii-Specific Considerations

### Climate Factors
- **High Humidity**: Requires larger capacity systems
- **Year-Round Cooling**: Heat pumps recommended
- **Salt Air**: Corrosion-resistant equipment needed
- **High Energy Costs**: Premium efficiency often cost-effective

### Installation Considerations
- **Permit Requirements**: Hawaii building codes
- **Electrical Upgrades**: May be needed for larger systems
- **Ductwork**: Often needs replacement in older homes
- **Accessibility**: Island-specific installation challenges

## Support

For technical support or pricing updates, contact Fuse Hawaii.

---

**Fuse Hawaii HVAC Estimation System**  
*Accurate estimates for Oahu's unique climate and market conditions*