# Checklist de Modales (CA-01..CA-06)

## Criterios de Aceptación
- **CA-01** Apertura correcta al primer clic (modal visible + overlay).
- **CA-02** Cancelar/X cierra sin ejecutar acción.
- **CA-03** Éxito cierra modal automáticamente.
- **CA-04** Error mantiene modal abierto y muestra mensaje.
- **CA-05** Sin duplicados ni modales huérfanos; loading bloquea doble submit.
- **CA-06** Al cerrar, foco vuelve al trigger y overlay/scroll se restauran.

## Inventario de modales (pendiente de revisión)

> Estado inicial: **Pendiente**. Marcar como **OK** o **Con errores** al revisar.

| Módulo | Modal / Archivo | Tipo | Estado | Observaciones |
|---|---|---|---|---|
| Maintenance OT | `src/components/maintenance/OT/FinishWorkOrderModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Maintenance OT | `src/components/maintenance/OT/CorrectionWorkOrderModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Maintenance | `src/components/maintenance/ApprovalConfirmationModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Agreements | `src/components/agreements/AgreementModalForm/AgreementModalForm.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Settings Roles | `src/components/Settings/Roles/RoleModalForm.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Settings Roles | `src/components/Settings/Roles/RolesList.tsx` | `Modal.error` | **OK** | CA-04: setTimeout para evitar ejecución durante render |
| Settings Locations | `src/components/Settings/Locations/LocationModalForm.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Settings Locations | `src/components/Settings/Locations/ListLocation.tsx` | `Modal.error` | **OK** | CA-04: setTimeout para evitar ejecución durante render |
| Notifications | `src/components/notifications/NotificationDetailModal/NotificationDetailModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Maintenance | `src/components/maintenance/MaintenanceModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Assets | `src/components/assets/AssetFormModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/TechnicalEvaluation/TechnicalEvaluationModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Quote/RejectQuoteModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Quote/CreateQuoteModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Quote/CorrectionQuoteModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Quote/ApproveModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Maintenance/ScheduleVisitModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/Maintenance/CorrectionVisitModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Permits | `src/components/Permits/CreatePermitModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Admin Organizations | `src/components/Admin/organizations/OrganizationPreviewModal.tsx` | `<Modal>` | **OK** | Componente de contenido, se usa dentro de OrganizationsList |
| Admin Organizations | `src/components/Admin/organizations/OrganizationModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Admin Organizations | `src/components/Admin/organizations/InviteOrganizationModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Admin Organizations | `src/components/Admin/organizations/OrganizationsList.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Admin Organizations | `src/components/Admin/organizations/LinkOrganizationModal.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados |
| Settings Responsible | `src/components/Settings/Assets/Responsible/ResponsibleList.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Permits | `src/components/Permits/PermitsList.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Settings AssetTypes | `src/components/Settings/Assets/AssetTypes/AssetTypesList.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Admin Users | `src/components/Admin/Users/UsersList.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| WorkOrders | `src/components/workOrders/WorkOrderView/WorkOrderView.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Profile | `src/components/common/Profile.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| WorkOrders | `src/components/workOrders/WorkOrder/WorkOrder.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Dynamic Forms | `src/components/dynamicFomrs/FormTemplateSelectorOld.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Dynamic Forms | `src/components/dynamicFomrs/FormTemplateSelector.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Dynamic Forms | `src/components/dynamicFomrs/FileCloneHandler.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Dynamic Forms | `src/components/dynamicFomrs/FormSubmissions.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable, keyboard) |
| Images | `src/components/common/images/MultipleImageUpload.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable=false, keyboard=false) |
| Assets | `src/components/assets/BulkAssetUpload/BulkAssetUpload.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable=false, keyboard=false) |
| Upload | `src/components/Upload/FileUploader.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (2 modales: error + PDF preview, destroyOnClose, maskClosable=false, keyboard=false) |
| Permits Forms | `src/components/Permits/PermitForms/Section4.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable=false, keyboard=false) |
| Permits Forms | `src/components/Permits/PermitForms/Section2.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable=false, keyboard=false) |
| Admin Users | `src/components/Admin/Users/UsersBulkImport.tsx` | `<Modal>` | **OK** | CA-01..CA-06 aplicados (destroyOnClose, maskClosable=false, keyboard=false) |
| WorkOrders | `src/components/workOrders/HotWorkOrder.tsx` | `<Modal>` | Pendiente |  |
| Maintenance | `src/components/maintenance/MaintenanceForm/MaintenanceForm.tsx` | `<Modal>` | Pendiente |  |
| Images | `src/components/common/images/ImageGalleryCarousel.tsx` | `<Modal>` | Pendiente |  |
| Agreements | `src/components/agreements/AgreementPreview.tsx` | `<Modal>` | Pendiente |  |
| Notifications | `src/components/notifications/NotificationBell/NotificationBell.tsx` | `<Modal>` | Pendiente |  |
| Settings Maintenance | `src/components/Settings/Maintenance/FailureTypes/FailureTypeSettings.tsx` | `<Modal>` | Pendiente |  |
| Helpers | `src/helpers/Messages.tsx` | `CustomModal` | Pendiente |  |

## Modales imperativos (Modal.confirm/info/success/error/warning)

| Módulo | Archivo | Uso | Estado | Observaciones |
|---|---|---|---|---|
| Agreements | `src/components/agreements/AgreementsList/AgreementsList.tsx` | `Modal.confirm` | Pendiente |  |
| Settings Roles | `src/components/Settings/Roles/RolesList.tsx` | `Modal.error` | **OK** | CA-04: setTimeout para evitar ejecución durante render |
| Settings Locations | `src/components/Settings/Locations/ListLocation.tsx` | `Modal.error` | **OK** | CA-04: setTimeout para evitar ejecución durante render |
| WorkOrders | `src/components/workOrders/WorkOrderView/WorkOrderView.tsx` | `Modal.error` | Pendiente |  |
| Context | `src/provider/ContextProvider.tsx` | `Modal.error` | Pendiente |  |
| Maintenance | `src/hooks/maintenance/useMaintenanceForm.ts` | `Modal.info/success` | Pendiente |  |
| Assets | `src/components/assets/BulkAssetUpload/BulkAssetUpload.tsx` | `Modal.success/error` | **OK** | CA-03: success cierra con onOk→onCancel; CA-04: error mantiene modal abierto |
| Agreements | `src/components/agreements/AgreementModalForm/AgreementModalForm.tsx` | `Modal.confirm` | Pendiente |  |
| Settings Roles | `src/components/Settings/Roles/RoleModalForm.tsx` | `Modal.confirm` | **OK** | CA-02: Confirmación antes de cerrar (comportamiento esperado) |
| Settings Locations | `src/components/Settings/Locations/LocationModalForm.tsx` | `Modal.confirm` | **OK** | CA-02: Confirmación antes de cerrar (comportamiento esperado) |
| Admin Users | `src/components/Admin/Users/UsersBulkImport.tsx` | `Modal.warning/success/error` | **OK** | CA-03: success/warning cierran con onOk→handleCloseModal; CA-04: error mantiene modal abierto |
| Helpers | `src/helpers/Messages.tsx` | `Modal.*` | Pendiente |  |
