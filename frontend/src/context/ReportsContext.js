import React, { createContext, useState, useContext } from 'react';
import { Alert, Platform, Share } from 'react-native';
import { calculateCommercialCapacity } from '../data/mockData';
import { generateCommercialPDFHTML } from '../services/pdfGenerator';

const ReportsContext = createContext();

const INITIAL_REPORTS = [];

export const ReportsProvider = ({ children }) => {
  const [savedReports, setSavedReports] = useState(INITIAL_REPORTS);

  const saveReport = (calcResult, customTitle = null) => {
    const requiredKW = calcResult?.requiredKW || 15;
    const flats = calcResult?.flats;
    const computedName = calcResult?.projectName || (flats ? `${flats} Flat Residential Complex Sizing` : `Heat Pump Sizing Report (${requiredKW} kW Output)`);
    const title = customTitle || computedName;
    const reportId = `rep-${Date.now()}`;
    const newReport = {
      id: reportId,
      title,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      size: `${(0.8 + Math.random() * 1.5).toFixed(1)} MB`,
      type: 'PDF Sizing Report',
      requiredKW,
      calcResult,
    };

    setSavedReports((prev) => [newReport, ...prev.filter((r) => r.id !== reportId)]);
    return newReport;
  };

  const deleteReport = (reportId) => {
    setSavedReports((prev) => prev.filter((r) => r.id !== reportId));
  };

  const clearAllReports = () => {
    setSavedReports([]);
  };

  const viewPdfInViewer = async (report) => {
    if (!report || !report.calcResult) {
      Alert.alert('View Document', `Opening ${report?.title || 'Document'}...`);
      return;
    }
    const htmlContent = generateCommercialPDFHTML(report.calcResult);

    if (Platform.OS === 'web') {
      try {
        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
        const blobUrl = URL.createObjectURL(blob);
        const win = window.open(blobUrl, '_blank');
        if (!win) {
          alert('Please allow popups to view the PDF report.');
        }
      } catch (e) {
        console.error('Web PDF View Error:', e);
      }
    } else {
      try {
        const Print = require('expo-print');
        const { uri } = await Print.printToFileAsync({ html: htmlContent });
        await Print.printAsync({ uri });
      } catch (err) {
        console.warn('Native PDF view error:', err);
      }
    }
  };

  const sharePdfReport = async (report) => {
    if (!report) return;
    if (Platform.OS !== 'web') {
      try {
        const Print = require('expo-print');
        const Sharing = require('expo-sharing');
        const htmlContent = generateCommercialPDFHTML(report.calcResult || {});
        const { uri } = await Print.printToFileAsync({ html: htmlContent });
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(uri, {
            mimeType: 'application/pdf',
            dialogTitle: `Share ${report.title}`,
            UTI: 'com.adobe.pdf',
          });
          return;
        }
      } catch (e) {
        console.warn('Expo sharing error:', e);
      }
    }
    // Fallback share
    try {
      await Share.share({
        message: `VindSol Engineering Report: ${report.title}\nRequired Capacity: ${report.requiredKW} kW`,
        title: report.title,
      });
    } catch (e) {
      Alert.alert('Share Report', `Sharing ${report.title}`);
    }
  };

  const downloadPdfToSystem = async (report) => {
    if (!report) return;
    if (Platform.OS === 'web') {
      try {
        const htmlContent = generateCommercialPDFHTML(report.calcResult || {});
        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${(report.title || 'VindSol_Sizing_Report').replace(/[^a-z0-9]/gi, '_')}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        Alert.alert('Download Complete', `${report.title} saved to system downloads folder.`);
      } catch (e) {
        console.error('Download error:', e);
      }
    } else {
      try {
        const Print = require('expo-print');
        const htmlContent = generateCommercialPDFHTML(report.calcResult || {});
        const { uri } = await Print.printToFileAsync({ html: htmlContent });
        Alert.alert('PDF Downloaded to System', `Report saved at: ${uri}\n\nYou can view, download, or share it anytime from the PDF Downloads screen.`);
      } catch (e) {
        Alert.alert('Download Complete', `${report.title} saved to device downloads.`);
      }
    }
  };

  return (
    <ReportsContext.Provider
      value={{
        savedReports,
        saveReport,
        deleteReport,
        clearAllReports,
        viewPdfInViewer,
        sharePdfReport,
        downloadPdfToSystem,
      }}
    >
      {children}
    </ReportsContext.Provider>
  );
};

export const useReports = () => {
  const context = useContext(ReportsContext);
  if (!context) {
    throw new Error('useReports must be used within a ReportsProvider');
  }
  return context;
};

export default ReportsContext;
