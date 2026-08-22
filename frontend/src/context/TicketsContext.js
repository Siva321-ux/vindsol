import React, { createContext, useContext, useState } from 'react';

const INITIAL_TICKETS = [];

const TicketsContext = createContext();

export const TicketsProvider = ({ children }) => {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const addTicket = (newTicket) => {
    const ticketObj = {
      id: newTicket.id || `SRV-${Math.floor(2000 + Math.random() * 8000)}`,
      title: newTicket.title || newTicket.serviceType || 'Service Request',
      serviceType: newTicket.serviceType || newTicket.category || 'General HVAC Inspection',
      systemModel: newTicket.systemModel || 'VindSol VCHP Series',
      systemSerial: newTicket.systemSerial || 'VS-GEN-2026-001',
      address: newTicket.address || 'Registered Customer Address',
      dateCreated: 'Just Now',
      scheduledVisit: newTicket.scheduledVisit || 'Scheduled within 24 Hours',
      status: 'Technician Assigned',
      statusTag: 'In Progress',
      badgeColor: 'green',
      detail: 'Technician Assigned · Scheduled Visit Soon',
      actionText: 'Track Progress →',
      ...newTicket,
    };

    setTickets(prev => [ticketObj, ...prev]);
    return ticketObj;
  };

  const getTicketById = (id) => {
    if (!id) return tickets[0];
    const cleanId = id.replace('#', '').toLowerCase();
    return tickets.find(t => t.id.toLowerCase() === cleanId) || tickets[0];
  };

  const updateTicket = (id, updatedFields) => {
    if (!id) return;
    const cleanId = id.replace('#', '').toLowerCase();
    setTickets(prev =>
      prev.map(t => (t.id.toLowerCase() === cleanId ? { ...t, ...updatedFields } : t))
    );
  };

  const cancelTicket = (id) => {
    if (!id) return;
    const cleanId = id.replace('#', '').toLowerCase();
    setTickets(prev => prev.filter(t => t.id.toLowerCase() !== cleanId));
  };

  return (
    <TicketsContext.Provider value={{ tickets, addTicket, getTicketById, updateTicket, cancelTicket }}>
      {children}
    </TicketsContext.Provider>
  );
};

export const useTickets = () => useContext(TicketsContext);
