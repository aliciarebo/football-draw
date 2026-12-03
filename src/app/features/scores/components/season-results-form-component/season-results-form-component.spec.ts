import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Player } from '../../../predictions/models/player.model';
import { Team } from '../../../predictions/models/team-model';
import { SeasonResults } from '../../models/season-result.model';

import { SeasonResultsFormComponent } from './season-results-form-component';

describe('SeasonResultsFormComponent', () => {
  let component: SeasonResultsFormComponent;
  let fixture: ComponentFixture<SeasonResultsFormComponent>;

  const team: Team = { id: 1, clubName: 'Test Club' };
  const player: Player = { id: 2, name: 'Test Player', position: 'Forward' };
  const emptyResults: SeasonResults = {
    laLigaWinner: null,
    championsLeagueWinner: null,
    copaReyWinner: null,
    superCopaWinner: null,
    topScorer: null,
    standOutPlayer: null,
    disappointmentPlayer: null,
    ballondOr: null,
    goldenBoot: null,
    zamoraWinner: null,
  };
  const confirmedResults: SeasonResults = {
    ...emptyResults,
    laLigaWinner: team,
    topScorer: player,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeasonResultsFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SeasonResultsFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should allow submission with every result pending', () => {
    const emit = vi.spyOn(component.seasonResults, 'emit');

    fixture.debugElement.query(By.css('button[type="submit"]')).nativeElement.click();

    expect(emit).toHaveBeenCalledExactlyOnceWith(emptyResults);
  });

  it('should submit confirmed results alongside pending categories', () => {
    const emit = vi.spyOn(component.seasonResults, 'emit');
    component.seasonResultsForm.controls.laLigaWinner.setValue(team);
    component.seasonResultsForm.controls.topScorer.setValue(player);

    fixture.debugElement.query(By.css('button[type="submit"]')).nativeElement.click();

    expect(emit).toHaveBeenCalledExactlyOnceWith(confirmedResults);
  });

  it('should populate the form when existing results arrive', async () => {
    fixture.componentRef.setInput('initialResults', confirmedResults);
    await fixture.whenStable();

    expect(component.seasonResultsForm.getRawValue()).toEqual(confirmedResults);
  });

  it('should submit a cleared result as pending while preserving other confirmed results', async () => {
    fixture.componentRef.setInput('initialResults', confirmedResults);
    await fixture.whenStable();
    const emit = vi.spyOn(component.seasonResults, 'emit');
    component.seasonResultsForm.controls.topScorer.setValue(null);

    fixture.debugElement.query(By.css('button[type="submit"]')).nativeElement.click();

    expect(emit).toHaveBeenCalledExactlyOnceWith({ ...confirmedResults, topScorer: null });
  });
});
