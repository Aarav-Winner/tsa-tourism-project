import pandas as pd
import numpy as np
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

class TourismDataLoader:
    def __init__(self):
        self.arrivals_data = None
        self.gdp_data = None
        self.tourism_gdp_data = None
        self.processed_data = None
        
        # INFLATION DEFLATORS
        self.inflation_deflators = {
            2016: 1.009,
            2017: 1.013,
            2018: 1.024,
            2019: 1.019,
            2020: 1.012,
            2021: 1.047, 
            2022: 1.167, 
            2023: 1.195  
        }
        
        self.independent_shocks = {
            'United Kingdom': {'shock': 'Brexit', 'impact_2020_2022': -0.025},
            'Hong Kong': {'shock': 'Protests', 'impact_2020_2022': -0.040},
            'Venezuela': {'shock': 'Economic Collapse', 'impact_2020_2022': -0.080},
            'Lebanon': {'shock': 'Currency Crisis', 'impact_2020_2022': -0.090},
            'Chile': {'shock': 'Civil Unrest', 'impact_2020_2022': -0.025},
            'Myanmar': {'shock': 'Military Coup', 'impact_2020_2022': -0.030},
            'Sudan': {'shock': 'Military Coup', 'impact_2020_2022': -0.060}
        }
    
    def load_mock_data(self):
        """
        Load mock tourism arrival data (2016-2023)
        In production, this would read from CSV files or APIs
        """
        # GLOBAL ARRIVALS (millions)
        arrivals_data = {
            'Year': [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
            'Global_Arrivals_M': [1235, 1326, 1407, 1460, 381, 596, 965, 1285],
            'Europe_Arrivals_M': [580, 618, 700, 710, 234, 380, 580, 670],
            'AsiaPacific_Arrivals_M': [350, 380, 420, 480, 77, 200, 400, 480],
            'Americas_Arrivals_M': [200, 210, 220, 180, 47, 90, 150, 175],
            'Africa_Arrivals_M': [58, 63, 67, 67, 28, 45, 60, 67],
            'MiddleEast_Arrivals_M': [47, 55, 60, 83, 20, 48, 75, 93],
        }
        self.arrivals_data = pd.DataFrame(arrivals_data)
        
        # TOURISM GDP SHARE (from UNWTO data via Our World in Data)
        tourism_gdp_data = {
            'Country': ['France', 'Germany', 'Spain', 'USA', 'Austria', 'Thailand', 
                       'China', 'Japan', 'Singapore', 'Italy', 'Maldives', 'Mauritius',
                       'Mexico', 'Egypt', 'Indonesia', 'Canada', 'Australia', 'Turkey',
                       'Croatia', 'Cyprus'],
            'Tourism_Pct_GDP_2019': [4.0, 4.0, 6.8, 2.8, 4.2, 12.0, 3.7, 3.0, 4.5, 2.4,
                                     60.0, 28.0, 8.6, 12.0, 7.0, 2.1, 2.9, 4.8, 15.0, 18.0],
            'Arrivals_2019_M': [68, 39, 84, 78, 15, 40, 142, 32, 19, 65, 1.7, 0.4,
                               42, 9, 15, 20, 9.3, 45, 15, 3.8],
            'Arrivals_2020_M': [37, 18, 27, 19, 7, 8, 27, 8, 3, 18, 0.27, 0.09,
                               11, 3.6, 4, 5, 3, 12, 3.8, 1.2],
            'Arrivals_2023_M': [76, 32, 85, 68, 13, 35, 39, 25, 16, 58, 1.3, 0.31,
                               35, 8.5, 14, 22, 10.5, 50, 12, 2.8],
            'Income_Level': ['High', 'High', 'High', 'High', 'High', 'Upper-Middle',
                           'Upper-Middle', 'High', 'High', 'High', 'Upper-Middle', 'Upper-Middle',
                           'Upper-Middle', 'Lower-Middle', 'Lower-Middle', 'High', 'High', 'Upper-Middle',
                           'High', 'High'],
            'Region': ['Europe', 'Europe', 'Europe', 'Americas', 'Europe', 'Southeast Asia',
                      'East Asia', 'East Asia', 'Southeast Asia', 'Europe', 'South Asia', 'Africa',
                      'Americas', 'Africa', 'Southeast Asia', 'Americas', 'Oceania', 'Middle East',
                      'Europe', 'Europe']
        }
        self.tourism_gdp_data = pd.DataFrame(tourism_gdp_data)
        
        # NOMINAL GDP (current USD, billions) - WILL BE ADJUSTED FOR INFLATION
        gdp_data = {
            'Country': ['France', 'Germany', 'Spain', 'USA', 'Austria', 'Thailand', 
                       'China', 'Japan', 'Singapore', 'Italy', 'Maldives', 'Mauritius',
                       'Mexico', 'Egypt', 'Indonesia', 'Canada', 'Australia', 'Turkey',
                       'Croatia', 'Cyprus'],
            'GDP_2019_Nominal_B': [2780, 4000, 1390, 21060, 516, 470, 14720, 5080, 372, 2010,
                                   5.6, 35, 1240, 305, 1120, 1750, 1390, 770, 70, 28],
            'GDP_2020_Nominal_B': [2550, 3800, 1100, 20900, 460, 430, 14720, 5000, 340, 1850,
                                   3.8, 29, 1040, 265, 1020, 1640, 1300, 720, 60, 24],
            'GDP_2021_Nominal_B': [2780, 4030, 1390, 23315, 500, 470, 17734, 5150, 500, 2180,
                                   5.0, 33, 1290, 300, 1190, 2140, 1600, 720, 80, 27],
            'GDP_2022_Nominal_B': [2780, 3860, 1320, 25744, 540, 410, 18010, 4080, 500, 2010,
                                   4.5, 32, 1290, 280, 1130, 2140, 1700, 730, 75, 28],
            'GDP_2023_Nominal_B': [2980, 4210, 1430, 27360, 580, 470, 17715, 4190, 540, 2190,
                                   5.0, 35, 1380, 310, 1320, 2130, 1790, 800, 85, 30],
        }
        self.gdp_data = pd.DataFrame(gdp_data)
    
    def apply_inflation_adjustment(self):
        """
        FIX 2: Convert nominal GDP to real GDP (2015 USD baseline)
        This removes inflation effects so we measure REAL economic impact
        """
        gdp_cols = ['GDP_2019_Nominal_B', 'GDP_2020_Nominal_B', 'GDP_2021_Nominal_B', 
                   'GDP_2022_Nominal_B', 'GDP_2023_Nominal_B']
        years = [2019, 2020, 2021, 2022, 2023]
        
        for col, year in zip(gdp_cols, years):
            deflator = self.inflation_deflators.get(year, 1.0)
            real_col = col.replace('Nominal', 'Real_2015_USD')
            self.gdp_data[real_col] = self.gdp_data[col] / deflator
        
        return self.gdp_data
    
    def calculate_gdp_losses(self):
        """
        Calculate economic losses for each country (real GDP, 2015 USD)
        Compares 2019 baseline to 2020-2022 performance
        """
        # Real GDP columns
        gdp_2019_real = self.gdp_data['GDP_2019_Nominal_B'] / self.inflation_deflators[2019]
        gdp_2020_real = self.gdp_data['GDP_2020_Nominal_B'] / self.inflation_deflators[2020]
        gdp_2022_real = self.gdp_data['GDP_2022_Nominal_B'] / self.inflation_deflators[2022]
        
        # Calculate losses
        gdp_loss_2020_B = gdp_2020_real - gdp_2019_real
        gdp_loss_2020_Pct = (gdp_loss_2020_B / gdp_2019_real) * 100
        
        cumulative_loss_2022_B = gdp_2022_real - gdp_2019_real
        cumulative_loss_2022_Pct = (cumulative_loss_2022_B / gdp_2019_real) * 100
        
        self.gdp_data['GDP_Loss_2020_Pct_Real'] = gdp_loss_2020_Pct
        self.gdp_data['Cumulative_Loss_2022_Pct_Real'] = cumulative_loss_2022_Pct
        
        return self.gdp_data
    
    def calculate_arrival_losses(self):
        """
        Calculate tourism arrival losses and recovery rates
        """
        # 2020 collapse
        self.tourism_gdp_data['Arrivals_Loss_2020_Pct'] = (
            (self.tourism_gdp_data['Arrivals_2020_M'] - self.tourism_gdp_data['Arrivals_2019_M']) / 
            self.tourism_gdp_data['Arrivals_2019_M'] * 100
        )
        
        # Recovery rate 2023
        self.tourism_gdp_data['Recovery_Rate_2023_Pct'] = (
            self.tourism_gdp_data['Arrivals_2023_M'] / self.tourism_gdp_data['Arrivals_2019_M'] * 100
        )
        
        return self.tourism_gdp_data
    
    def mark_independent_shocks(self):
        """
        FIX 4: Mark countries with independent shocks for sensitivity analysis
        This allows us to run correlation WITH and WITHOUT shock countries
        """
        self.gdp_data['Has_Independent_Shock'] = self.gdp_data['Country'].isin(
            self.independent_shocks.keys()
        )
        
        self.gdp_data['Shock_Type'] = self.gdp_data['Country'].apply(
            lambda x: self.independent_shocks.get(x, {}).get('shock', 'None')
        )
        
        return self.gdp_data
    
    def process_all(self):
        """
        Master function: Load, clean, validate, and prepare all data
        """
        print("=" * 80)
        print("TOURISM VULNERABILITY INDEX: DATA PROCESSING")
        print("=" * 80)
        
        # Step 1: Load
        print("\n[1/6] Loading mock data...")
        self.load_mock_data()
        print(f"  ✓ Arrivals data: {len(self.arrivals_data)} years")
        print(f"  ✓ Tourism GDP data: {len(self.tourism_gdp_data)} countries")
        print(f"  ✓ GDP data: {len(self.gdp_data)} countries")
        
        # Step 2: Apply inflation adjustment (FIX 2)
        print("\n[2/6] Applying inflation adjustment (2015 USD baseline)...")
        self.apply_inflation_adjustment()
        print(f"  ✓ Deflated to real 2015 USD")
        print(f"  ✓ 2019 deflator: {self.inflation_deflators[2019]}")
        print(f"  ✓ 2022 deflator: {self.inflation_deflators[2022]} (highest inflation)")
        
        # Step 3: Calculate GDP losses
        print("\n[3/6] Calculating economic losses...")
        self.calculate_gdp_losses()
        print(f"  ✓ GDP loss 2020 calculated (real 2015 USD)")
        print(f"  ✓ Cumulative loss 2019-2022 calculated")
        
        # Step 4: Calculate arrival losses
        print("\n[4/6] Calculating tourism arrival losses...")
        self.calculate_arrival_losses()
        print(f"  ✓ Arrival loss 2020 calculated")
        print(f"  ✓ Recovery rate 2023 calculated")
        
        # Step 5: Mark independent shocks (FIX 4)
        print("\n[5/6] Marking independent shocks for sensitivity analysis...")
        self.mark_independent_shocks()
        print(f"  ✓ {self.gdp_data['Has_Independent_Shock'].sum()} countries marked with independent shocks")
        print(f"    - {', '.join(self.gdp_data[self.gdp_data['Has_Independent_Shock']]['Country'].tolist())}")
        
        # Step 6: Merge datasets
        print("\n[6/6] Merging datasets...")
        self.processed_data = self.gdp_data.merge(
            self.tourism_gdp_data[['Country', 'Tourism_Pct_GDP_2019', 'Arrivals_Loss_2020_Pct', 
                                   'Recovery_Rate_2023_Pct', 'Income_Level', 'Region']],
            on='Country'
        )
        print(f"  ✓ Merged dataset: {len(self.processed_data)} countries")
        
        print("\n" + "=" * 80)
        print("DATA PROCESSING COMPLETE")
        print("=" * 80)
        
        return self.processed_data

if __name__ == "__main__":
    loader = TourismDataLoader()
    data = loader.process_all()
    
    print("\n" + "=" * 80)
    print("SAMPLE DATA (First 5 countries)")
    print("=" * 80)
    print(data[['Country', 'Tourism_Pct_GDP_2019', 'Cumulative_Loss_2022_Pct_Real', 
                'Recovery_Rate_2023_Pct', 'Income_Level']].head())
    
    # Save for next script
    data.to_csv('tourism_vulnerability_data_PROCESSED.csv', index=False)
    print("\n✓ Data saved to: tourism_vulnerability_data_PROCESSED.csv")
