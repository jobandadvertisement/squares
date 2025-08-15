// HVAC Estimation System for Fuse Hawaii
// Hawaii-specific pricing and equipment data

class HVACEstimator {
    constructor() {
        this.estimates = [];
        this.initializeEventListeners();
    }

    // Hawaii-specific pricing data (as of 2024)
    static PRICING_DATA = {
        // Equipment costs (Hawaii prices are typically 20-30% higher than mainland)
        equipment: {
            'split-system': {
                'standard': {
                    'Carrier': { base: 3500, perTon: 1200 },
                    'Trane': { base: 3800, perTon: 1250 },
                    'Lennox': { base: 3600, perTon: 1220 },
                    'Rheem': { base: 3200, perTon: 1150 },
                    'Goodman': { base: 2800, perTon: 1050 }
                },
                'high': {
                    'Carrier': { base: 4200, perTon: 1400 },
                    'Trane': { base: 4500, perTon: 1450 },
                    'Lennox': { base: 4300, perTon: 1420 },
                    'Rheem': { base: 3900, perTon: 1350 },
                    'Goodman': { base: 3500, perTon: 1250 }
                },
                'premium': {
                    'Carrier': { base: 5200, perTon: 1700 },
                    'Trane': { base: 5500, perTon: 1750 },
                    'Lennox': { base: 5300, perTon: 1720 },
                    'Rheem': { base: 4900, perTon: 1650 },
                    'Goodman': { base: 4500, perTon: 1550 }
                }
            },
            'package-unit': {
                'standard': {
                    'Carrier': { base: 4200, perTon: 1300 },
                    'Trane': { base: 4500, perTon: 1350 },
                    'Lennox': { base: 4300, perTon: 1320 },
                    'Rheem': { base: 3900, perTon: 1250 },
                    'Goodman': { base: 3500, perTon: 1150 }
                },
                'high': {
                    'Carrier': { base: 5000, perTon: 1500 },
                    'Trane': { base: 5300, perTon: 1550 },
                    'Lennox': { base: 5100, perTon: 1520 },
                    'Rheem': { base: 4700, perTon: 1450 },
                    'Goodman': { base: 4300, perTon: 1350 }
                },
                'premium': {
                    'Carrier': { base: 6200, perTon: 1800 },
                    'Trane': { base: 6500, perTon: 1850 },
                    'Lennox': { base: 6300, perTon: 1820 },
                    'Rheem': { base: 5900, perTon: 1750 },
                    'Goodman': { base: 5500, perTon: 1650 }
                }
            },
            'mini-split': {
                'standard': {
                    'Mitsubishi': { base: 2800, perTon: 900 },
                    'Daikin': { base: 3000, perTon: 950 },
                    'LG': { base: 2600, perTon: 850 },
                    'Fujitsu': { base: 2900, perTon: 920 },
                    'Carrier': { base: 3200, perTon: 1000 }
                },
                'high': {
                    'Mitsubishi': { base: 3400, perTon: 1100 },
                    'Daikin': { base: 3600, perTon: 1150 },
                    'LG': { base: 3200, perTon: 1050 },
                    'Fujitsu': { base: 3500, perTon: 1120 },
                    'Carrier': { base: 3800, perTon: 1200 }
                },
                'premium': {
                    'Mitsubishi': { base: 4200, perTon: 1300 },
                    'Daikin': { base: 4400, perTon: 1350 },
                    'LG': { base: 4000, perTon: 1250 },
                    'Fujitsu': { base: 4300, perTon: 1320 },
                    'Carrier': { base: 4600, perTon: 1400 }
                }
            },
            'heat-pump': {
                'standard': {
                    'Carrier': { base: 3800, perTon: 1250 },
                    'Trane': { base: 4100, perTon: 1300 },
                    'Lennox': { base: 3900, perTon: 1270 },
                    'Rheem': { base: 3500, perTon: 1200 },
                    'Goodman': { base: 3100, perTon: 1100 }
                },
                'high': {
                    'Carrier': { base: 4500, perTon: 1450 },
                    'Trane': { base: 4800, perTon: 1500 },
                    'Lennox': { base: 4600, perTon: 1470 },
                    'Rheem': { base: 4200, perTon: 1400 },
                    'Goodman': { base: 3800, perTon: 1300 }
                },
                'premium': {
                    'Carrier': { base: 5500, perTon: 1750 },
                    'Trane': { base: 5800, perTon: 1800 },
                    'Lennox': { base: 5600, perTon: 1770 },
                    'Rheem': { base: 5200, perTon: 1700 },
                    'Goodman': { base: 4800, perTon: 1600 }
                }
            }
        },

        // Additional services pricing
        services: {
            'ductwork': { base: 2500, perZone: 800 },
            'thermostat': { smart: 350, wifi: 450, basic: 150 },
            'air-purifier': { base: 800, premium: 1200 },
            'dehumidifier': { base: 600, premium: 900 },
            'warranty': { extended: 800, premium: 1200 },
            'maintenance-plan': { annual: 300, quarterly: 500 }
        },

        // Labor costs (Hawaii rates)
        labor: {
            'new-installation': { base: 1800, perTon: 400 },
            'replacement': { base: 1200, perTon: 300 },
            'repair': { base: 150, perHour: 95 },
            'maintenance': { base: 120, perHour: 85 }
        },

        // Hawaii-specific factors
        hawaiiFactors: {
            'oahu': { location: 1.0, shipping: 1.15 },
            'maui': { location: 1.05, shipping: 1.20 },
            'kauai': { location: 1.08, shipping: 1.25 },
            'big-island': { location: 1.10, shipping: 1.30 }
        }
    };

    initializeEventListeners() {
        document.getElementById('generateEstimates').addEventListener('click', () => {
            this.generateEstimates();
        });

        document.getElementById('exportExcel').addEventListener('click', () => {
            this.exportToExcel();
        });
    }

    calculateTonnage(squareFootage, bedrooms, propertyType) {
        // Hawaii-specific tonnage calculation (higher due to humidity and heat)
        let baseTonnage = squareFootage / 400; // More conservative than mainland (500 sq ft per ton)
        
        // Adjust for bedrooms
        if (bedrooms > 0) {
            baseTonnage += bedrooms * 0.5;
        }
        
        // Adjust for property type
        if (propertyType === 'commercial') {
            baseTonnage *= 1.2;
        } else if (propertyType === 'industrial') {
            baseTonnage *= 1.5;
        }
        
        // Hawaii humidity factor
        baseTonnage *= 1.15;
        
        return Math.ceil(baseTonnage * 2) / 2; // Round to nearest 0.5
    }

    getBrandsForSystem(systemType) {
        const brands = Object.keys(HVACEstimator.PRICING_DATA.equipment[systemType].standard);
        return brands;
    }

    calculateEquipmentCost(systemType, efficiency, brand, tonnage) {
        const pricing = HVACEstimator.PRICING_DATA.equipment[systemType][efficiency][brand];
        return pricing.base + (pricing.perTon * tonnage);
    }

    calculateLaborCost(serviceType, tonnage) {
        const labor = HVACEstimator.PRICING_DATA.labor[serviceType];
        return labor.base + (labor.perTon * tonnage);
    }

    calculateAdditionalServices(selectedServices, zones) {
        let total = 0;
        const services = HVACEstimator.PRICING_DATA.services;

        selectedServices.forEach(service => {
            switch (service) {
                case 'ductwork':
                    total += services.ductwork.base + (services.ductwork.perZone * zones);
                    break;
                case 'thermostat':
                    total += services.thermostat.smart;
                    break;
                case 'air-purifier':
                    total += services.air-purifier.base;
                    break;
                case 'dehumidifier':
                    total += services.dehumidifier.base;
                    break;
                case 'warranty':
                    total += services.warranty.extended;
                    break;
                case 'maintenance-plan':
                    total += services.maintenance-plan.annual;
                    break;
            }
        });

        return total;
    }

    generateEstimates() {
        const formData = this.getFormData();
        
        if (!this.validateFormData(formData)) {
            alert('Please fill in all required fields.');
            return;
        }

        this.estimates = [];
        const systemType = formData.systemType;
        const efficiency = formData.efficiency;
        const brands = this.getBrandsForSystem(systemType);
        const tonnage = this.calculateTonnage(formData.squareFootage, formData.bedrooms, formData.propertyType);

        // Generate estimates for each brand
        brands.forEach(brand => {
            const estimate = this.createEstimate(formData, brand, systemType, efficiency, tonnage);
            this.estimates.push(estimate);
        });

        // Sort estimates by total price
        this.estimates.sort((a, b) => a.totalPrice - b.totalPrice);

        this.displayEstimates();
        document.getElementById('exportExcel').disabled = false;
    }

    createEstimate(formData, brand, systemType, efficiency, tonnage) {
        const equipmentCost = this.calculateEquipmentCost(systemType, efficiency, brand, tonnage);
        const laborCost = this.calculateLaborCost(formData.serviceType, tonnage);
        const additionalServicesCost = this.calculateAdditionalServices(formData.additionalServices, formData.zones);
        
        // Apply Hawaii location factor
        const locationFactor = HVACEstimator.PRICING_DATA.hawaiiFactors.oahu.location;
        const totalPrice = (equipmentCost + laborCost + additionalServicesCost) * locationFactor;

        return {
            customerName: formData.customerName,
            propertyAddress: formData.propertyAddress,
            propertyType: formData.propertyType,
            squareFootage: formData.squareFootage,
            bedrooms: formData.bedrooms,
            bathrooms: formData.bathrooms,
            serviceType: formData.serviceType,
            systemType: systemType,
            efficiency: efficiency,
            brand: brand,
            tonnage: tonnage,
            zones: formData.zones,
            additionalServices: formData.additionalServices,
            equipmentCost: equipmentCost,
            laborCost: laborCost,
            additionalServicesCost: additionalServicesCost,
            totalPrice: totalPrice,
            seerRating: this.getSEERRating(efficiency),
            features: this.getSystemFeatures(systemType, efficiency, brand)
        };
    }

    getSEERRating(efficiency) {
        const ratings = {
            'standard': '13-14 SEER',
            'high': '15-16 SEER',
            'premium': '17+ SEER'
        };
        return ratings[efficiency];
    }

    getSystemFeatures(systemType, efficiency, brand) {
        const features = [];
        
        // Base features by system type
        switch (systemType) {
            case 'split-system':
                features.push('Indoor & Outdoor Units', 'Ducted Air Distribution', 'Centralized Control');
                break;
            case 'package-unit':
                features.push('All-in-One Unit', 'Space Saving Design', 'Easy Installation');
                break;
            case 'mini-split':
                features.push('Ductless Design', 'Zone Control', 'Energy Efficient');
                break;
            case 'heat-pump':
                features.push('Heating & Cooling', 'Energy Efficient', 'Year-Round Comfort');
                break;
        }

        // Efficiency features
        if (efficiency === 'high' || efficiency === 'premium') {
            features.push('Variable Speed Compressor', 'Smart Thermostat Compatible');
        }
        if (efficiency === 'premium') {
            features.push('Advanced Air Filtration', 'WiFi Connectivity', 'Energy Monitoring');
        }

        // Brand-specific features
        const brandFeatures = {
            'Carrier': ['Infinity Control System', 'Greenspeed Intelligence'],
            'Trane': ['Climatuff Compressor', 'CleanEffects Air Filtration'],
            'Lennox': ['iComfort S30 Thermostat', 'PureAir Air Purification'],
            'Rheem': ['EcoNet Smart Thermostat', 'EcoNet Zoning System'],
            'Goodman': ['ComfortBridge Technology', '10-Year Warranty'],
            'Mitsubishi': ['Inverter Technology', 'Diamond Quality'],
            'Daikin': ['Intelligent Eye Sensor', 'Coanda Airflow'],
            'LG': ['Dual Inverter Technology', 'ThinQ Smart Control'],
            'Fujitsu': ['Fujitsu Air Stage', 'Advanced Airflow Control']
        };

        if (brandFeatures[brand]) {
            features.push(...brandFeatures[brand]);
        }

        return features;
    }

    getFormData() {
        const additionalServices = [];
        document.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
            additionalServices.push(checkbox.value);
        });

        return {
            customerName: document.getElementById('customerName').value,
            propertyAddress: document.getElementById('propertyAddress').value,
            propertyType: document.getElementById('propertyType').value,
            squareFootage: parseInt(document.getElementById('squareFootage').value) || 0,
            bedrooms: parseInt(document.getElementById('bedrooms').value) || 0,
            bathrooms: parseInt(document.getElementById('bathrooms').value) || 0,
            serviceType: document.getElementById('serviceType').value,
            systemType: document.getElementById('systemType').value,
            efficiency: document.getElementById('efficiency').value,
            zones: parseInt(document.getElementById('zones').value) || 1,
            additionalServices: additionalServices
        };
    }

    validateFormData(formData) {
        return formData.customerName && 
               formData.propertyAddress && 
               formData.squareFootage > 0;
    }

    displayEstimates() {
        const container = document.getElementById('estimatesContainer');
        const list = document.getElementById('estimatesList');
        
        list.innerHTML = '';
        
        this.estimates.forEach((estimate, index) => {
            const card = this.createEstimateCard(estimate, index + 1);
            list.appendChild(card);
        });
        
        container.style.display = 'block';
        container.scrollIntoView({ behavior: 'smooth' });
    }

    createEstimateCard(estimate, number) {
        const card = document.createElement('div');
        card.className = 'estimate-card';
        
        card.innerHTML = `
            <div class="estimate-header">
                <div class="estimate-title">Estimate #${number}: ${estimate.brand} ${estimate.systemType.replace('-', ' ').toUpperCase()}</div>
                <div class="estimate-price">$${estimate.totalPrice.toLocaleString()}</div>
            </div>
            <div class="estimate-details">
                <div class="detail-item">
                    <span class="detail-label">Customer:</span>
                    <span class="detail-value">${estimate.customerName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Property:</span>
                    <span class="detail-value">${estimate.squareFootage} sq ft, ${estimate.bedrooms} bed, ${estimate.bathrooms} bath</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">System:</span>
                    <span class="detail-value">${estimate.brand} ${estimate.systemType.replace('-', ' ')} - ${estimate.seerRating}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Capacity:</span>
                    <span class="detail-value">${estimate.tonnage} tons</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Zones:</span>
                    <span class="detail-value">${estimate.zones}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Equipment Cost:</span>
                    <span class="detail-value">$${estimate.equipmentCost.toLocaleString()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Labor Cost:</span>
                    <span class="detail-value">$${estimate.laborCost.toLocaleString()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Additional Services:</span>
                    <span class="detail-value">$${estimate.additionalServicesCost.toLocaleString()}</span>
                </div>
            </div>
            <div class="estimate-features">
                <div class="features-title">System Features:</div>
                <ul class="features-list">
                    ${estimate.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        return card;
    }

    exportToExcel() {
        if (this.estimates.length === 0) {
            alert('No estimates to export. Please generate estimates first.');
            return;
        }

        // Prepare data for Excel
        const workbook = XLSX.utils.book_new();
        
        // Create summary sheet
        const summaryData = this.estimates.map((estimate, index) => ({
            'Estimate #': index + 1,
            'Customer Name': estimate.customerName,
            'Property Address': estimate.propertyAddress,
            'Property Type': estimate.propertyType,
            'Square Footage': estimate.squareFootage,
            'Bedrooms': estimate.bedrooms,
            'Bathrooms': estimate.bathrooms,
            'Service Type': estimate.serviceType,
            'System Type': estimate.systemType,
            'Brand': estimate.brand,
            'Efficiency': estimate.seerRating,
            'Capacity (Tons)': estimate.tonnage,
            'Zones': estimate.zones,
            'Equipment Cost': estimate.equipmentCost,
            'Labor Cost': estimate.laborCost,
            'Additional Services Cost': estimate.additionalServicesCost,
            'Total Price': estimate.totalPrice,
            'Additional Services': estimate.additionalServices.join(', ')
        }));

        const summarySheet = XLSX.utils.json_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(workbook, summarySheet, 'Estimates Summary');

        // Create detailed sheet
        const detailedData = [];
        this.estimates.forEach((estimate, index) => {
            detailedData.push({
                'Estimate #': index + 1,
                'Brand': estimate.brand,
                'System Type': estimate.systemType,
                'Efficiency': estimate.seerRating,
                'Capacity (Tons)': estimate.tonnage,
                'Total Price': estimate.totalPrice,
                'Equipment Cost': estimate.equipmentCost,
                'Labor Cost': estimate.laborCost,
                'Additional Services Cost': estimate.additionalServicesCost
            });
            
            // Add features
            estimate.features.forEach(feature => {
                detailedData.push({
                    'Estimate #': '',
                    'Brand': '',
                    'System Type': '',
                    'Efficiency': '',
                    'Capacity (Tons)': '',
                    'Total Price': '',
                    'Equipment Cost': '',
                    'Labor Cost': '',
                    'Additional Services Cost': `• ${feature}`
                });
            });
            
            detailedData.push({
                'Estimate #': '',
                'Brand': '',
                'System Type': '',
                'Efficiency': '',
                'Capacity (Tons)': '',
                'Total Price': '',
                'Equipment Cost': '',
                'Labor Cost': '',
                'Additional Services Cost': ''
            });
        });

        const detailedSheet = XLSX.utils.json_to_sheet(detailedData);
        XLSX.utils.book_append_sheet(workbook, detailedSheet, 'Detailed Estimates');

        // Generate filename
        const customerName = this.estimates[0].customerName.replace(/[^a-zA-Z0-9]/g, '_');
        const date = new Date().toISOString().split('T')[0];
        const filename = `Fuse_Hawaii_HVAC_Estimates_${customerName}_${date}.xlsx`;

        // Download the file
        XLSX.writeFile(workbook, filename);
    }
}

// Initialize the estimator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new HVACEstimator();
});