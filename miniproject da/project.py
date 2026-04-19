# ==============================
# GLOBAL ENERGY DASHBOARD
# ==============================

import pandas as pd
import plotly.express as px
from dash import Dash, dcc, html, Input, Output

# ==============================
# LOAD DATA (EXCEL)
# ==============================
df = pd.read_excel(r"global_energy_sample.xlsx")

# ==============================
# DATA CLEANING
# ==============================
df = df.rename(columns={
    'Country': 'country',
    'Year': 'year',
    'Energy Consumption (TWh)': 'energy',
    'Renewable Share (%)': 'renewable',
    'Population (Millions)': 'population'
})

df = df.dropna()

# ==============================
# CREATE DASH APP
# ==============================
app = Dash(__name__)

# ==============================
# LAYOUT DESIGN
# ==============================
app.layout = html.Div(style={'backgroundColor': '#111', 'color': 'white'}, children=[

    html.H1("🌍 Global Energy Consumption Dashboard",
            style={'textAlign': 'center'}),

    # Dropdown
    html.Label("Select Country:", style={'marginLeft': '20px'}),
    dcc.Dropdown(
        id='country-dropdown',
        options=[{'label': c, 'value': c} for c in df['country'].unique()],
        value='India',
        style={'width': '50%', 'margin': 'auto'}
    ),

    # Year Slider
    html.Label("Select Year:", style={'marginLeft': '20px'}),
    dcc.Slider(
        id='year-slider',
        min=df['year'].min(),
        max=df['year'].max(),
        step=1,
        value=df['year'].max(),
        marks={int(year): str(year) for year in df['year'].unique()}
    ),

    dcc.Graph(id='energy-trend'),
    dcc.Graph(id='renewable-trend'),
    dcc.Graph(id='gdp-energy'),
    dcc.Graph(id='world-map')
])

# ==============================
# CALLBACK FUNCTION
# ==============================
@app.callback(
    [Output('energy-trend', 'figure'),
     Output('renewable-trend', 'figure'),
     Output('gdp-energy', 'figure'),
     Output('world-map', 'figure')],
    [Input('country-dropdown', 'value'),
     Input('year-slider', 'value')]
)
def update_dashboard(selected_country, selected_year):

    filtered_country = df[df['country'] == selected_country]
    filtered_year = df[df['year'] == selected_year]

    # Energy Trend
    fig1 = px.line(filtered_country, x='year', y='energy',
                   title=f'Energy Consumption Trend - {selected_country}',
                   markers=True)

    # Renewable Trend
    fig2 = px.line(filtered_country, x='year', y='renewable',
                   title='Renewable Energy Share (%)',
                   markers=True)

    # GDP vs Energy (if GDP exists)
    if 'gdp' in df.columns:
        fig3 = px.scatter(filtered_country,
                          x='gdp',
                          y='energy',
                          size='population',
                          title='GDP vs Energy Consumption')
    else:
        fig3 = px.scatter(filtered_country,
                          x='population',
                          y='energy',
                          size='population',
                          title='Population vs Energy Consumption')

    # World Map
    fig4 = px.choropleth(filtered_year,
                         locations="country",
                         locationmode="country names",
                         color="energy",
                         title=f"Global Energy Consumption ({selected_year})")

    return fig1, fig2, fig3, fig4


# ==============================
# RUN APP
# ==============================
if __name__ == '__main__':
    app.run(debug=True)