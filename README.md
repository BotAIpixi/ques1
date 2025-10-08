# Allocation Manager - Modern UX with MD Support

A modern, responsive web application for managing resource allocations across users, projects, and markets (rynek) with advanced validation, Man Days (MD) support, and external interface capabilities.

## Features

### ✨ Core Functionality
- **Dashboard View**: Comprehensive overview of allocations by user, project, and market
- **Excel File Upload**: Drag-and-drop support for "Plan Szczegółowy" sheets with MD data
- **MD Integration**: Full support for Man Days allocation with automatic percentage conversion
- **Monthly Breakdown**: Process monthly MD allocation data from Excel
- **Automatic Allocation**: Add new allocations with real-time validation
- **100% Capacity Validation**: Prevents over-allocation of user time
- **Reports Module**: Advanced filtering, charts, and PDF export capabilities
- **External Interface**: Configure and import data from external APIs

### 📊 Man Days (MD) Support
- **Excel Integration**: Reads MD data from "Plan Szczegółowy" sheet
- **Monthly Columns**: Supports month-by-month MD allocation (Jan, Feb, Mar... or Sty, Lut, Mar...)
- **Auto Conversion**: Converts MD to percentage (22 working days = 100%)
- **Dual Input**: Enter allocations as percentages OR Man Days
- **Real-time Sync**: Automatic conversion between % and MD in forms

### 🎨 Modern UX Design
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Tailwind CSS**: Modern, clean design with beautiful components
- **Interactive Tables**: Sortable, filterable data views
- **Progress Bars**: Visual allocation indicators
- **Status Badges**: Color-coded status indicators
- **Loading States**: Smooth loading animations and feedback

### 📊 Data Visualization
- **Summary Cards**: Quick overview of total users, projects, and markets
- **Allocation Tables**: Detailed breakdowns by user, project, and market
- **Progress Indicators**: Visual representation of capacity utilization
- **Color-coded Status**: Easy identification of over-allocated users
- **Interactive Charts**: Dynamic charts with Chart.js for visual analysis
- **Date Filtering**: 4-month default view with customizable date ranges
- **PDF Reports**: Export filtered data and charts to professional PDF reports
- **Configurable Charts**: Select chart types, colors, and display options

## Getting Started

### Quick Start
1. Open `allocation-manager.html` in your web browser
2. The application will start with sample data loaded
3. Navigate between tabs to explore different features

### Uploading Your Data

#### Expected Excel Format - "Plan Szczegółowy" Sheet
Your Excel file should contain a sheet named "Plan Szczegółowy" with these columns:
- **Pracownik/User/Person**: Employee name (flexible column naming)
- **Projekt/Project**: Project name  
- **Rynek/Market/Region**: Market/Region
- **Monthly MD Columns**: Jan, Feb, Mar... or Sty, Lut, Mar... (MD values per month)
- **MD/Days/Allocation**: Total MD allocation (if not using monthly columns)
- **Start Date/End Date**: Allocation dates (optional)
- **Opis/Description**: Role or position (optional)

#### Sample Data
Two sample files are included:
- `Plan-Szczegolowy-sample.csv` - Sample data with monthly MD allocation
- `sample-allocations.csv` - Basic allocation data

#### MD to Percentage Conversion
The system converts Man Days to percentage using the formula:
- 22 working days per month = 100% allocation
- 1 MD = ~4.55% allocation
- This can be customized in the application settings

### Using the Application

#### 1. Dashboard
- View summary statistics
- Monitor user capacity utilization
- Check project allocations
- Analyze market distribution

#### 2. Upload File
- Drag and drop Excel files (.xlsx, .xlsm, .xls)
- Real-time file validation
- Processing feedback with warnings/errors
- Automatic data import and summary calculation

#### 3. Auto Allocate
- Add new allocations manually
- Real-time capacity validation
- Prevents over-allocation (>100%)
- User capacity monitoring
- Form validation with helpful error messages

#### 4. Reports
- Apply date filters with 4-month default view from current date
- Generate interactive charts for data visualization
- Configure chart types, colors, and display options
- Export comprehensive PDF reports with selected charts
- Analyze filtered data summaries for specific time periods
- Support for User Allocation, Project Distribution, Market Breakdown, Capacity Analysis, and Timeline charts

#### 5. External Config
- Configure external API endpoints
- Map data fields from external sources
- Test API connections
- Import data from external systems

## Key Features in Detail

### Validation System
- **Capacity Validation**: Ensures no user exceeds 100% allocation
- **Date Validation**: End date must be after start date
- **Required Fields**: All mandatory fields must be completed
- **Real-time Feedback**: Immediate validation results

### User Experience
- **Drag & Drop**: Intuitive file upload interface
- **Progressive Enhancement**: Works with or without JavaScript
- **Error Handling**: Comprehensive error messages and recovery
- **Loading States**: Clear feedback during processing

### Data Management
- **Multi-dimensional Analysis**: View data by user, project, or market
- **Dynamic Calculations**: Real-time summary updates
- **Status Tracking**: Monitor allocation status and capacity
- **Export Ready**: Data formatted for easy export/integration

## Technical Implementation

### Technologies Used
- **HTML5**: Modern semantic markup
- **CSS3**: Custom styles with Tailwind CSS framework
- **JavaScript ES6+**: Modern JavaScript features
- **Chart.js**: Interactive chart library for data visualization
- **jsPDF**: PDF generation for reports
- **html2canvas**: Canvas rendering for chart export
- **SheetJS**: Excel file parsing and processing
- **SVG Icons**: Scalable vector graphics for crisp UI
- **Responsive Design**: Mobile-first approach

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

### File Support
- Excel formats: .xlsx, .xlsm, .xls
- CSV files (can be converted to Excel)
- Drag-and-drop upload
- Browse file selection

## Advanced Features

### External Interface Integration
Configure external data sources to automatically import allocation data:

1. **API Configuration**
   - Set endpoint URL
   - Choose HTTP method (GET/POST/PUT)
   - Configure authentication (API key)

2. **Field Mapping**
   - Map external field names to internal structure
   - Flexible data transformation
   - Validation of incoming data

3. **Connection Testing**
   - Test API connectivity
   - Validate data format
   - Error handling and reporting

### Data Validation Rules
- **User Capacity**: Maximum 100% allocation per user
- **Date Logic**: End date must be after start date
- **Required Fields**: User, Project, Market, Allocation, Dates
- **Range Validation**: Allocation must be 1-100%
- **Format Validation**: Proper date and number formats

### Performance Optimization
- **Efficient DOM Updates**: Minimal reflows and repaints
- **Data Caching**: Client-side data storage
- **Lazy Loading**: On-demand feature loading
- **Responsive Design**: Optimized for all screen sizes

## Customization

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors (modify CSS variables in the `<style>` section)
- Layout (adjust grid and flexbox classes)
- Components (modify card, button, and form styles)

### Data Fields
To add new fields or modify existing ones:
1. Update the data structure in JavaScript
2. Modify form inputs in the HTML
3. Update validation logic
4. Adjust table columns and displays

### External Integration
The external interface system is designed to be flexible:
- Add new API authentication methods
- Implement custom data transformations
- Add new import formats
- Extend validation rules

## Security Considerations

- **Input Validation**: All user inputs are validated
- **XSS Prevention**: Proper data sanitization
- **API Security**: Secure API key handling
- **File Upload Security**: File type validation
- **Client-side Only**: No server-side data storage

## Support and Maintenance

### Common Issues
1. **File Upload Fails**: Check file format and size
2. **Validation Errors**: Review required fields and data ranges
3. **Display Issues**: Ensure modern browser compatibility
4. **API Connection**: Verify endpoint URL and authentication

### Best Practices
- Keep allocation data up to date
- Regularly validate user capacity
- Monitor for over-allocation warnings
- Use consistent naming conventions
- Backup data before major changes

## Future Enhancements

Potential improvements for future versions:
- Advanced chart customization and drill-down capabilities
- Multiple date range comparisons in reports
- Automated scheduling and report delivery
- Data export to multiple formats (Excel, CSV, JSON)
- Historical allocation tracking and trend analysis
- Multi-language support for Polish and English
- User authentication and role-based permissions
- Real-time collaboration features
- Mobile app version with offline capabilities
- Integration with popular project management tools

## License

This application is provided as-is for demonstration purposes. Feel free to modify and extend according to your needs.

---

**Note**: The current version uses mock data for Excel file processing. For production use, implement actual Excel parsing using libraries like SheetJS or similar.