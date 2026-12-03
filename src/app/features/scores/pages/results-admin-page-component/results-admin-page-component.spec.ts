import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PredictionOptionsFacade } from '../../../predictions/facade/prediction-options.facade';
import { Player } from '../../../predictions/models/player.model';
import { Team } from '../../../predictions/models/team-model';
import { SeasonResultFacade } from '../../facade/season-results.facade';
import { SeasonResults } from '../../models/season-result.model';

import { ResultsAdminPageComponent } from './results-admin-page-component';

describe('ResultsAdminPageComponent', () => {
  let component: ResultsAdminPageComponent;
  let fixture: ComponentFixture<ResultsAdminPageComponent>;

  const optionsFacadeMock = {
    loadOptions: vi.fn(),
    ballonDorPlayers: signal<Player[]>([]),
    championsTeams: signal<Team[]>([]),
    goalkeeperPlayers: signal<Player[]>([]),
    laLigaPlayers: signal<Player[]>([]),
    laLigaTeams: signal<Team[]>([]),
  } satisfies Pick<
    PredictionOptionsFacade,
    | 'loadOptions'
    | 'ballonDorPlayers'
    | 'championsTeams'
    | 'goalkeeperPlayers'
    | 'laLigaPlayers'
    | 'laLigaTeams'
  >;

  const seasonResultFacadeMock = {
    obtainSeasonResults: vi.fn(),
    seasonResults: signal<SeasonResults | null>(null),
  } satisfies Pick<SeasonResultFacade, 'obtainSeasonResults' | 'seasonResults'>;

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [ResultsAdminPageComponent],
      providers: [
        { provide: PredictionOptionsFacade, useValue: optionsFacadeMock },
        { provide: SeasonResultFacade, useValue: seasonResultFacadeMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsAdminPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load prediction options and season results on init', () => {
    expect(optionsFacadeMock.loadOptions).toHaveBeenCalledTimes(1);
    expect(seasonResultFacadeMock.obtainSeasonResults).toHaveBeenCalledTimes(1);
  });
});
