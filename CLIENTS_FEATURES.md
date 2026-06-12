# 🏢 Clients & Opportunities - Features & Propuestas

## ✅ Implementado en v1.2.0

### Página de Clientes (/clients)

#### 1. **Dashboard Stats**
- **Active Clients**: Cantidad de clientes con oportunidades activas
- **Active Opportunities**: Cantidad de oportunidades abiertas (no cerradas)
- **Total Pipeline**: Suma de amounts de todas las oportunidades activas
- **Weighted Pipeline**: Pipeline ajustado por probabilidad de cierre

#### 2. **Client Cards**
Cada cliente muestra:
- Nombre del cliente
- Account Executive (AE)
- Solutions Engineer Core (SE)
- Total de tareas asociadas al cliente
- Badge de warning si hay tareas overdue
- Link a Org62

#### 3. **Opportunities por Cliente**
Cada oportunidad muestra:
- Nombre de la oportunidad
- **Stage** (Prospecting, Qualification, Discovery, Proposal, Negotiation, Closed Won/Lost)
- **Amount** en USD formateado
- **Probability** de cierre (0-100%)
- **Close Date**
- **Task Count** (total de tareas)
- **Task Progress** (X/Y done)
- **Warning** si hay tareas overdue
- Links a Org62 y Slack channel

#### 4. **Visual Indicators**
- Color coding por stage de oportunidad
- Badges para warnings
- Hover effects en cards
- Responsive grid layout

---

## 📊 Campos de Oportunidad - Detalles

### Campos Actuales Implementados

#### 1. **Stage** (OpportunityStage)
Representa la etapa del proceso de venta:
- `Prospecting` (Gris) - Identificación inicial
- `Qualification` (Azul) - Calificación del lead
- `Discovery` (Cyan) - Descubrimiento de necesidades
- `Proposal` (Púrpura) - Propuesta enviada
- `Negotiation` (Naranja) - Negociación activa
- `Closed Won` (Verde) - Ganada 🎉
- `Closed Lost` (Rojo) - Perdida ❌

**Por qué importa**: Permite trackear el avance en el sales funnel y calcular métricas por etapa.

#### 2. **Amount** (number)
Valor monetario de la oportunidad en USD.

**Por qué importa**:
- Calcular pipeline total
- Priorizar oportunidades
- Forecasting de revenue

#### 3. **Close Date** (Date)
Fecha esperada de cierre.

**Por qué importa**:
- Planning de recursos
- Prioritización de esfuerzos
- Alertas de oportunidades próximas a cerrar

#### 4. **Probability** (0-100%)
Porcentaje de probabilidad de cerrar la oportunidad.

**Por qué importa**:
- Calcular weighted pipeline (más realista que pipeline total)
- Forecasting más preciso
- Identificar oportunidades con baja probabilidad que necesitan atención

**Cálculo típico por stage**:
- Prospecting: 10%
- Qualification: 20%
- Discovery: 40%
- Proposal: 65%
- Negotiation: 80%
- Closed Won: 100%
- Closed Lost: 0%

---

## 💡 Campos Adicionales Propuestos

### High Priority - Para implementar en v2.0

#### 1. **Expected Revenue** (calculado)
```typescript
expectedRevenue = amount * (probability / 100)
```
**Por qué**: Da una visión más realista del pipeline que el amount bruto.

**Dónde mostrar**:
- En client card junto al amount
- En dashboard stats como "Expected Revenue" card
- En gráficos de forecast

#### 2. **Days to Close** (calculado)
```typescript
daysToClose = closeDate - today
```
**Por qué**: Identificar oportunidades urgentes.

**Visual**:
- Badge rojo si < 7 días
- Badge naranja si < 30 días
- Mostrar en opportunity card

#### 3. **Opportunity Owner** (string)
Persona responsable de la oportunidad (puede ser diferente del AE).

**Por qué**:
- Accountability clara
- Filtrar oportunidades por owner
- Asignación de tareas

#### 4. **Next Step** (string)
Próximo paso o acción para mover la oportunidad forward.

**Ejemplo**:
- "Send proposal by EOW"
- "Schedule demo with VP Engineering"
- "Follow up on contract review"

**Por qué**:
- Claridad en el proceso
- Evitar que oportunidades se estanquen
- Visibility para managers

#### 5. **Last Activity Date** (Date)
Fecha de la última interacción (tarea completada, comentario, etc.).

**Por qué**:
- Identificar oportunidades "frías" sin actividad reciente
- Alert system: "No activity in 14 days"

#### 6. **Competitors** (string[])
Lista de competidores identificados en el deal.

**Por qué**:
- Battle cards específicos
- Estrategia de positioning
- Win/loss analysis

---

### Medium Priority - Para v3.0

#### 7. **Source** (enum)
Cómo llegó la oportunidad:
- `Inbound` - Marketing generado
- `Outbound` - Sales generado
- `Referral` - Referido por cliente
- `Partner` - Canal de partner
- `Event` - Evento/conferencia

**Por qué**: Análisis de ROI por canal de adquisición.

#### 8. **Product/Solution** (string[])
Qué productos o soluciones se están vendiendo.

**Por qué**:
- Forecasting por producto
- Cross-sell opportunities
- Resource allocation

#### 9. **Decision Makers** (Contact[])
Lista de stakeholders y su rol:
```typescript
interface Contact {
  name: string;
  title: string;
  role: 'Champion' | 'Decision Maker' | 'Influencer' | 'Blocker';
  email?: string;
  phone?: string;
}
```

**Por qué**:
- Mapping de stakeholders
- Strategy para multi-threading
- Risk mitigation

#### 10. **Risk Factors** (string[])
Riesgos identificados:
- "Budget not confirmed"
- "Long procurement process"
- "Competitor has incumbent position"
- "No clear timeline"

**Por qué**:
- Proactive risk management
- Early warning system
- Strategy adjustments

#### 11. **Success Criteria** (string[])
Qué define el éxito para el cliente:
- "Reduce costs by 20%"
- "Improve time-to-market by 30%"
- "Support 10x user growth"

**Por qué**:
- Alignment con cliente
- Proposal tailoring
- Post-sale success tracking

---

### Low Priority - Nice to Have (v4.0+)

#### 12. **Deal Age** (calculado)
Días desde que la oportunidad fue creada.

**Por qué**: Identificar deals que se están alargando demasiado.

#### 13. **Forecast Category** (enum)
Para forecasting más preciso:
- `Commit` - Alta confianza de cierre
- `Best Case` - Posible pero no seguro
- `Pipeline` - En etapas tempranas
- `Omitted` - Excluido del forecast

#### 14. **Win Probability AI** (number)
Probability calculada por ML model basado en:
- Stage actual
- Deal age
- Activity level
- Historical win rate
- Competitor presence

**Por qué**: Forecasting más preciso que probability manual.

#### 15. **Health Score** (0-100)
Score compuesto basado en:
- Activity recency
- Engagement level
- Stage progression velocity
- Risk factors

Visual: 🟢 Healthy | 🟡 At Risk | 🔴 Needs Attention

---

## 📈 Métricas Adicionales Propuestas

### Dashboard Stats - Expansión

#### Métricas Actuales
1. ✅ Active Clients
2. ✅ Active Opportunities
3. ✅ Total Pipeline
4. ✅ Weighted Pipeline

#### Nuevas Métricas Propuestas

**1. Average Deal Size**
```typescript
avgDealSize = totalPipeline / activeOpportunities
```

**2. Win Rate** (requiere historical data)
```typescript
winRate = (closedWon / (closedWon + closedLost)) * 100
```

**3. Average Sales Cycle**
```typescript
avgSalesCycle = average(closeDate - createdAt) for closedWon
```

**4. Pipeline Coverage**
```typescript
pipelineCoverage = totalPipeline / quarterTarget
```
Ejemplo: $1.1M pipeline / $500K target = 2.2x coverage

**5. Best Case / Commit Split**
- Show pipeline breakdown by forecast category
- Visual: stacked bar or pie chart

**6. Pipeline by Stage**
Breakdown showing:
- Prospecting: $X
- Qualification: $Y
- Discovery: $Z
- etc.

**7. Opportunities Closing This Month/Quarter**
List of opps with closeDate in current period.

---

## 🎨 UI/UX Improvements Propuestas

### 1. **Opportunity Detail Modal**
Similar al task detail modal, pero para oportunidades:
- Ver todos los campos
- Editar inline
- Timeline de actividad
- Lista de tareas asociadas
- Comments thread

### 2. **Pipeline View**
Vista alternativa tipo funnel:
```
Prospecting    ████████ $500K (10 opps)
Qualification  ██████   $400K (8 opps)
Discovery      ████     $300K (5 opps)
Proposal       ███      $200K (3 opps)
Negotiation    ██       $150K (2 opps)
```

### 3. **Opportunity Health Dashboard**
Grid view con health scores:
- 🟢 5 opportunities healthy
- 🟡 3 opportunities at risk
- 🔴 2 opportunities need attention

Click para drill-down y ver qué hacer.

### 4. **Forecast View**
Table view optimizado para forecasting:
| Opportunity | Stage | Amount | Probability | Expected | Close Date | Forecast Category |
|------------|-------|--------|-------------|----------|------------|-------------------|
| Deal A     | Prop  | $500K  | 65%         | $325K    | Jul 30     | Best Case        |
| Deal B     | Nego  | $350K  | 80%         | $280K    | Aug 15     | Commit           |

Filtros por:
- Owner
- Stage
- Close date range
- Forecast category

### 5. **Activity Feed**
Timeline de actividad por cliente/opportunity:
- "Task completed: Demo Prep"
- "Stage changed: Discovery → Proposal"
- "Comment added by Jane Smith"
- "Meeting scheduled for July 20"

### 6. **Comparison View**
Comparar oportunidades side-by-side:
- Útil para prioritization
- Show key metrics side by side
- Highlight differences

---

## 🔔 Alerts & Notifications Propuestas

### 1. **Opportunity Alerts**
- 🔴 **Stale Opportunity**: No activity in 14 days
- 🟠 **Close Date Approaching**: Closing in < 7 days
- 🟡 **Stage Too Long**: In same stage > 30 days
- ⚠️ **Low Probability**: < 20% probability for > 60 days
- 🔴 **Overdue Tasks**: Opportunity has overdue tasks

### 2. **Pipeline Alerts**
- Pipeline below target (< 2x coverage)
- Too many opportunities in early stages
- Win rate trending down

### 3. **Client Alerts**
- Client has multiple at-risk opportunities
- High-value client with low engagement
- Client churn risk (all opps closed lost)

---

## 📊 Reports & Analytics Propuestas

### 1. **Win/Loss Analysis**
- Win rate by stage
- Win rate by competitor
- Win rate by product
- Common reasons for losses

### 2. **Pipeline Health Report**
- Pipeline velocity (how fast opps move through stages)
- Conversion rate by stage
- Bottlenecks identification
- Stage duration analysis

### 3. **Sales Performance Report**
- Performance by AE/SE
- Average deal size by rep
- Win rate by rep
- Activity levels

### 4. **Client Lifetime Value**
- Total revenue per client
- Average deal size per client
- Repeat business rate
- Upsell/cross-sell success

---

## 🎯 Integraciones Propuestas (v3.0)

### 1. **Org62 Sync**
Auto-sync de:
- Client info
- Opportunity fields (stage, amount, closeDate, probability)
- Updates bidireccionales

### 2. **Slack Integration**
- Notifications en channel de opportunity cuando:
  - Stage changes
  - Tasks completed
  - Close date approaching
  - Risk alerts

### 3. **Calendar Integration**
- Auto-link meetings a opportunities
- Meeting notes → task comments
- Timeline de meetings en opportunity view

### 4. **Email Integration**
- Track emails sent/received por opportunity
- Email → automatic activity log
- Sentiment analysis de email responses

---

## 🚀 Implementación Recomendada

### Phase 1 (v1.2.0) - ✅ Completado
- ✅ Client list page
- ✅ Basic stats (clients, opps, pipeline)
- ✅ Opportunity cards con stage, amount, probability, closeDate
- ✅ Task count por opportunity
- ✅ Warning badges para overdue tasks
- ✅ Links to Org62 y Slack

### Phase 2 (v2.0) - Next
- [ ] Opportunity detail modal
- [ ] Add/Edit opportunities
- [ ] Expected revenue calculation
- [ ] Days to close indicator
- [ ] Next step field
- [ ] Last activity tracking
- [ ] Pipeline breakdown chart

### Phase 3 (v2.5)
- [ ] Health scores
- [ ] Activity feed
- [ ] Opportunity alerts
- [ ] Risk factors
- [ ] Competitors tracking

### Phase 4 (v3.0)
- [ ] Org62 sync
- [ ] Slack notifications
- [ ] Decision makers mapping
- [ ] Win/loss analysis
- [ ] Pipeline reports

---

## 💭 Preguntas para Refinar

1. **¿Qué campos son más críticos para tu workflow actual?**
   - Next step?
   - Risk factors?
   - Competitors?

2. **¿Cómo priorizas oportunidades hoy?**
   - Por amount?
   - Por close date?
   - Por probability?
   - Por cliente?

3. **¿Qué información te falta para tomar decisiones?**
   - Health score?
   - Activity tracking?
   - Win/loss patterns?

4. **¿Qué reportes necesitas semanalmente?**
   - Forecast por quarter?
   - Pipeline coverage?
   - At-risk opportunities?

5. **¿Cómo usarías la página de Clients?**
   - Quick overview de status?
   - Preparación para reuniones?
   - Prioritization de esfuerzos?

---

**¿Te gustaría que implemente alguno de estos campos/features ahora o refinamos más la propuesta?**
